import { HttpModule } from "@nestjs/axios"; // <-- 📌 À ajouter
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { CandidatesModule } from "candidates/candidates.module";
import { AddressModule } from "../addresses/address.module";
import { BrevoModule } from "../brevo/brevo.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { RecruitersModule } from "../recruiters/recruiters.module";
import { UsersModule } from "../users/users.module";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./strategies/jwt.strategy";

@Module({
  imports: [
    ConfigModule,
    UsersModule,
    PassportModule,
    HttpModule,
    BrevoModule,
    NotificationsModule,
    CandidatesModule,
    AddressModule,
    RecruitersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const secret = configService.get("JWT_ACCESS_SECRET");
        const expiresIn = configService.get("JWT_EXPIRES_IN") || "3600s";

        if (!secret) {
          throw new Error("JWT_ACCESS_SECRET is not configured");
        }

        return {
          secret,
          signOptions: {
            expiresIn,
          },
        };
      },
      inject: [ConfigService],
    }),
  ],
  exports: [AuthService],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
