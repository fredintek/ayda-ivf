import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import appConfig from './config/app.config';
import dbCofig from './config/db.cofig';
import { TypeOrmModule } from '@nestjs/typeorm';
import jwtConfig from './config/jwt.config';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { RoleGuard } from './auth/guards/role.guard';
import { AccessTokenGuard } from './auth/guards/access-token.guard';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationGuard } from './auth/guards/authentication.guard';
import { UserModule } from './user/user.module';
import { MailModule } from './mail/mail.module';
import { PaginationModule } from './common/pagination/pagination.module';
import { PageModule } from './page/page.module';
import { SectionModule } from './section/section.module';
import { TreatmentModule } from './treatment/treatment.module';
import { HomeModule } from './home/home.module';
import mailConfig from './config/mail.config';

const NODE_ENV_FILE = process.env.NODE_ENV ?? 'development';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${NODE_ENV_FILE}`,
      load: [appConfig, dbCofig, jwtConfig, mailConfig],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        autoLoadEntities: Boolean(
          configService.get('dbConfig.autoLoadEntities'),
        ),
        synchronize: Boolean(configService.get('dbConfig.autoSync')),
        host: configService.get<string>('dbConfig.host'),
        port: +configService.get('dbConfig.port'),
        username: configService.get('dbConfig.username'),
        password: configService.get('dbConfig.password'),
        database: configService.get('dbConfig.name'),
      }),
    }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      imports: [ConfigModule],
      global: true,
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.secret'),
        signOptions: {
          audience: configService.get<string>('jwt.audience'),
          issuer: configService.get<string>('jwt.issuer'),
          expiresIn: configService.get<string>('jwt.expiresIn'),
        },
      }),
    }),
    AuthModule,
    UserModule,
    MailModule,
    PaginationModule,
    PageModule,
    SectionModule,
    TreatmentModule,
    HomeModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    RoleGuard,
    AccessTokenGuard,
    { provide: APP_GUARD, useClass: AuthenticationGuard },
  ],
})
export class AppModule {}
