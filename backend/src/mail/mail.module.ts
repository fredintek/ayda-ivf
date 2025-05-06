import { Module } from '@nestjs/common';
import { MailService } from './providers/mail.service';
import { User } from 'src/user/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { PugAdapter } from '@nestjs-modules/mailer/dist/adapters/pug.adapter';
import { cwd } from 'process';

@Module({
  providers: [MailService],
  imports: [
    MailerModule.forRootAsync({
      inject: [ConfigService],
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get('mail.mailHost'),
          port: Number(configService.get('mail.mailPort')),
          secure: configService.get('mail.mailSecure') === 'true',
          auth: {
            user: configService.get('mail.mailUsername'),
            pass: configService.get('mail.mailPassword'),
          },
        },
        defaults: {
          from: `Ayda IVF <${configService.get('mail.fromEmail')}>`,
        },
        template: {
          dir: join(cwd(), 'src', 'mail', 'templates'),
          adapter: new PugAdapter({ inlineCssEnabled: true }),
          options: {
            strict: false,
          },
        },
      }),
    }),
    TypeOrmModule.forFeature([User]),
  ],
  exports: [MailService],
})
export class MailModule {}
