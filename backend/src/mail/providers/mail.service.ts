import { MailerService } from '@nestjs-modules/mailer';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { User } from 'src/user/user.entity';
import { ContactUsDto } from '../dtos/ContactUsDto.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  constructor(
    /**
     * Injecting MailerService
     */
    private mailerService: MailerService,

    /**
     * Injecting MailerService
     */
    private readonly configService: ConfigService,
  ) {}

  /**
   * send welcome email for newly registered users
   */
  public async sendUserWelcome(user: User): Promise<void> {
    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Welcome to our platform!',
      template: './welcome',
      context: { user },
    });
  }

  /**
   * send reset password token email
   */
  public async sendResetPasswordToken(user: User, resetPasswordToken: string) {
    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Reset Password Request',
      template: './reset-password',
      context: { user, resetPasswordToken },
    });
  }

  /**
   * send contact us email
   */
  private async contactUs(user: ContactUsDto) {
    await this.mailerService.sendMail({
      to: this.configService.get('mail.toEmail'),
      subject: 'Contact Us <AydaIVF>',
      template: './contact-us',
      context: { user },
    });
  }

  public async sendContactUs(user: ContactUsDto) {
    try {
      await this.contactUs(user);
      return {
        message: 'Email sent successfully!',
      };
    } catch (error) {
      console.log('contact us email error: ', error);
      throw new InternalServerErrorException('Email transfer failed');
    }
  }
}
