import { type MiddlewareConsumer, Module, type NestModule } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AlertModule } from "alerts/alert.module";
import { CaslModule } from "./_common/casl/casl.module";
import { LoggingInterceptor } from "./_common/interceptors/logging.interceptor";
import { LoggerModule } from "./_common/logger/logger.module";
import { LoggerMiddleware } from "./_common/middleware/logger.middleware";
import { AddressModule } from "./addresses/address.module";
import { AIModule } from "./ai/ai.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ApplicationsModule } from "./applications/applications.module";
import { AuthModule } from "./auth/auth.module";
import { JwtStrategy } from "./auth/strategies/jwt.strategy";
import { LocalStrategy } from "./auth/strategies/local.strategy";
import { BrevoModule } from "./brevo/brevo.module";
import { CandidatesModule } from "./candidates/candidates.module";
import { ChatModule } from "./chat/chat.module";
import { ChecklistModule } from "./checklist/checklist.module";
import { HealthModule } from "./health/health.module";
import { MarketingModule } from "./marketing/marketing.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { OffersModule } from "./offers/offers.module";
import { RecruitersModule } from "./recruiters/recruiters.module";
import { UsersModule } from "./users/users.module";

@Module({
  imports: [
    CaslModule, // CASL pour les permissions
    LoggerModule,
    AuthModule,
    UsersModule,
    ChatModule,
    AlertModule,
    AddressModule,
    OffersModule,
    ApplicationsModule,
    NotificationsModule,
    BrevoModule,
    MarketingModule,
    ChecklistModule,
    HealthModule,
    AIModule,
    CandidatesModule,
    RecruitersModule,
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true, // rend le ConfigService accessible partout
      envFilePath: ".env", // (optionnel si c’est à la racine)
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => {
        const host = config.get<string>("DB_HOST");
        const username = config.get<string>("DB_USERNAME");
        const password = config.get<string>("DB_PASSWORD");
        const database = config.get<string>("DB_DATABASE");

        if (!host || !username || !password || !database) {
          throw new Error(
            "Database configuration is incomplete. Please check DB_HOST, DB_USERNAME, DB_PASSWORD, and DB_DATABASE environment variables.",
          );
        }

        return {
          type: "mysql",
          host,
          port: parseInt(config.get<string>("DB_PORT") || "3306", 10),
          username,
          password,
          database,
          entities: [`${__dirname}/**/*.entity{.ts,.js}`],
          synchronize: false,
        };
      },
      inject: [ConfigService],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const secret = configService.get("JWT_ACCESS_SECRET");
        const expiresIn = configService.get("JWT_ACCESS_EXPIRES_IN", "15m");

        if (!secret) {
          throw new Error("JWT_ACCESS_SECRET is not configured");
        }

        return {
          // Configuration par défaut pour l'access token
          secret,
          signOptions: {
            expiresIn,
          },
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    LocalStrategy,
    JwtStrategy,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes("*");
  }
}
