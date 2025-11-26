import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LoggerModule } from "../_common/logger/logger.module";
import { BrevoModule } from "../brevo/brevo.module";
import { Candidate } from "../candidates/candidate.entity";
import { UsersModule } from "../users/users.module";
import { EmailChannel } from "./channels/email.channel";
import { WhatsappChannel } from "./channels/whatsapp.channel";
import { NotificationsController } from "./notifications.controller";
import { NotificationService } from "./notifications.service";

@Module({
  imports: [
    BrevoModule,
    UsersModule,
    LoggerModule,
    HttpModule,
    ConfigModule,
    TypeOrmModule.forFeature([Candidate]),
  ],
  controllers: [NotificationsController],
  providers: [NotificationService, EmailChannel, WhatsappChannel],
  exports: [NotificationService],
})
export class NotificationsModule {}
