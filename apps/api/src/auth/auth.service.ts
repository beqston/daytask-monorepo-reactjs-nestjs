import { BadRequestException, ConflictException, Injectable, NotAcceptableException, NotFoundException, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayloadType } from 'src/types/jwtpayload';
import { ConfigService } from '@nestjs/config';
import bcrypt from "bcrypt"
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from '@prisma/client';
import { OAuth2Client } from 'google-auth-library';
import { MailService } from 'src/mail/mail.service';
import * as crypto from "crypto"; 
import { ResetPasswordDto } from './dto/reset-password.dto';

interface GoogleUserInfo {
  sub: string;
  email: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
}

@Injectable()
export class AuthService {
  private readonly googleClient: OAuth2Client;
  constructor(
    private jwtService:JwtService,
    private configService:ConfigService,
    private prisma:PrismaService,
    private mailService:MailService
  ){
    this.googleClient = new OAuth2Client(
      this.configService.get<string>(
        "auth.googleClientSecret"
      )
    )
  }

  async generateTokens(payload:JwtPayloadType){
    const [acsessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret:this.configService.getOrThrow<string>("auth.jwtAccessSecret"),
        expiresIn:this.configService.getOrThrow<string>("auth.jwtAccessExpiresIn") as any
      }),

      this.jwtService.signAsync(payload, {
        secret:this.configService.getOrThrow<string>("auth.jwtRefreshSecret"),
        expiresIn:this.configService.getOrThrow<string>("auth.jwtRefreshExpiresIn") as any
      })
    ]);

    return{
      acsessToken,
      refreshToken
    }
  }
  
  async login(user:Pick<User, 'id' | 'email' | 'role' | 'fullName' | 'imageUrl'>) {
    // create payload
    const payload = {sub:user.id, email:user.email, role:user.role}
    // generate access and refresh tokens
    const{acsessToken, refreshToken}=await this.generateTokens(payload);

    // hashed refresh token
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    // save hashed refresh token in database
    await this.prisma.user.update({
      where: { id: user.id },
      data: { isActive:true, hashedRefreshToken },
    });
    return{
      user:{
        id:user.id,
        email:user.email,
        role:user.role,
        fullName:user.fullName,
        imageUrl:user.imageUrl
      },
      acsessToken,
      refreshToken
    };
  }

  async validateUser(email:string, password:string) {
    if(!email || !password) throw new BadRequestException("Please provide email and password");
    
    const user = await this.prisma.user.findUnique({where:{email}});
    if(!user) throw new BadRequestException("Invalid credentials");

    if(!user || !user.password){
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) throw new NotAcceptableException("Invalid credentials");

    const {password:_, ...result} = user;
    return result;
  }

   async refreshToken(user:Pick<User, "id"|"email" | "role">){

    const payload = {sub:user.id, email:user.email, role:user.role}
    const {refreshToken, acsessToken} = await this.generateTokens(payload);

    const hasedRefreshToken = await bcrypt.hash(refreshToken, 10);

    await this.prisma.user.update({where:{id:user.id}, data:{hashedRefreshToken:hasedRefreshToken}});

    return { 
      acsessToken,
      refreshToken
     };
  }

  async logout(id:string){
    return this.prisma.user.update({where:{id}, data:{hashedRefreshToken:null, isActive:false}});
  }

  async findById(id:string){
    const user = await this.prisma.user.findUnique({where:{id}});
    //check if doesn't user
    if(!user) throw new UnauthorizedException("User not found!");

    // return user nececery values
     return{
      id:user.id,
      email:user.email,
      role:user.role,
      fullName:user.fullName,
      imageUrl:user.imageUrl,
     }
  }

  private async findOrCreateGoogleUser(data:{
    googleId:string,
    email:string,
    fullName:string,
    imageUrl:string | null,
  }){
    // fing user with googleId
    const byGoogleId = await this.prisma.user.findUnique({
      where: { googleId: data.googleId },
    });
    if (byGoogleId){
      return byGoogleId;
    };

    // if email exist, user can't create account
    const byEmail = await this.prisma.user.findUnique({
      where: { email: data.email },
    });
    if (byEmail) {
      throw new ConflictException(
        'This email is registered with a password. Please log in with email.',
      );
    }

    return this.prisma.user.create({
      data: {
        email: data.email,
        googleId: data.googleId,
        fullName: data.fullName,
        imageUrl: data.imageUrl,
      },
    });
    }

async loginWithGoogle(accessToken: string) {
  const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new UnauthorizedException("Invalid Google access token");
  }

  const payload = (await res.json()) as GoogleUserInfo;

  if (!payload.sub || !payload.email || !payload.email_verified) {
    throw new UnauthorizedException("Invalid Google user profile");
  }

  const user = await this.findOrCreateGoogleUser({
    googleId: payload.sub,
    email: payload.email,
    fullName: payload.name ?? payload.email.split("@")[0],
    imageUrl: payload.picture || null,
  });

  const { acsessToken, refreshToken } = await this.generateTokens({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  const safeUser = {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    imageUrl: user.imageUrl,
  };

  return {
    acsessToken,
    refreshToken,
    user: safeUser,
  };
}

  async forgotPassword(email:string){
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({where:{email:normalizedEmail}});
    if (!user) {
      return {
        message: 'If an account with that email exists, a reset link has been sent.',
      };
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    try {
      const frontendUrl = this.configService.get<string>('auth.frontendUrl');
      const resetUrl = `${frontendUrl ?? 'http://localhost:5173'}/reset-password?token=${rawToken}`;
      await this.mailService.sendPasswordResetLink(user.email, resetUrl);
      await this.prisma.user.update({
        where:{id:user.id},
        data:{
          resetPasswordTokenHash:tokenHash,
          resetPasswordExpiresAt:expiresAt,
        }
      });
    } catch (error) {
        console.error('Failed to send password reset email', error);
        throw new ServiceUnavailableException('Unable to send reset email right now.');
    }

    return {
      message: 'If an account with that email exists, a reset link has been sent.',
    };
  }

  async resetPassword(dto:ResetPasswordDto){

    const tokenHash = crypto.createHash("sha256").update(dto.token.trim()).digest("hex");
    
    const user = await this.prisma.user.findFirst({
      where:{
        resetPasswordTokenHash:tokenHash,
        resetPasswordExpiresAt:{
          gt:new Date(),
        }
      }
    });
    if (!user) {
      throw new BadRequestException('Reset token is invalid or has expired.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    await this.prisma.user.update({
      where:{id:user.id},
      data:{
        password:passwordHash,
        resetPasswordTokenHash:null,
        resetPasswordExpiresAt:null,
      }
    })

    return {
      message: 'Password has been reset successfully.',
    };
  }
}
