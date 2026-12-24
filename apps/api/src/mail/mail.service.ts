import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly resend = new Resend(process.env.RESEND_API_KEY);

  async sendPasswordResetLink(email: string, resetUrl: string) {
    await this.resend.emails.send({
      from: process.env.MAIL_FROM ?? 'Daytask <noreply@example.com>',
      to: email,
      subject: 'Reset Password — Daytask',
      html: `
        <p>Rset passwort on this link:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>If you didn't send this message, don't use it!</p>
      `,
    });
  }
}