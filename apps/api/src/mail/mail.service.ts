import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly resend: Resend;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('auth.resendApiKey');
    this.resend = new Resend(apiKey);
  }

  async sendPasswordResetLink(email: string, resetUrl: string) {
    const from =
      this.configService.get<string>('auth.mailFrom') ??
      'Daytask <noreply@example.com>';

    const { error } =await this.resend.emails.send({
      from,
      to: email,
      subject: 'Reset Password — Daytask',
      html: `
        <p>Reset password on this link:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>If you didn't send this message, don't use it!</p>
      `,
    });

    if (error) {
      throw new InternalServerErrorException(`Failed to send email: ${error.message}`);
    }
  }
}