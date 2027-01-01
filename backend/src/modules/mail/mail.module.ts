import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import {Global, Module} from '@nestjs/common';
import { MailService } from './mail.service';
import { join } from 'path';
import {ConfigService} from "@nestjs/config";


@Global()
@Module({
  imports: [
    MailerModule.forRootAsync({
      // imports: [ConfigModule], // import module if not enabled globally
      useFactory: async (config: ConfigService) => ({
        // transport: config.get("MAIL_TRANSPORT"),
        // or
        // SMTP_HOST sends mail to that server instead of Gmail (used by the test containers)
        transport: config.get('SMTP_HOST') ? {
          host: config.get('SMTP_HOST'),
          port: Number(config.get('SMTP_PORT') || 1025),
          secure: false,
        } : {
          service: 'gmail',
          // host: config.get('MAIL_HOST'),
          secure: false,
          auth: {
            user: config.get('MAIL_USER'),
            pass: config.get('MAIL_PASSWORD'),
          },
        },
        defaults: {
          from: `"No Reply" <${config.get('MAIL_FROM')}>`,
        },
        template: {
          dir: join(__dirname, 'templates'),
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [MailService],
  exports: [MailService], // 👈 export for DI
})
export class MailModule {}