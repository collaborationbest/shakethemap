import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OffersModule } from "@offers/offers.module";
import { UsersModule } from "@users/users.module";
import { LoggerModule } from "../_common/logger/logger.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { Offer } from "../offers/offer.entity";
import { ChatController } from "./chat.controller";
import { Conversation } from "./entities/conversation.entity";
import { Message } from "./entities/message.entity";
import { ChatService } from "./services/chat.service";
import { MessageMapper } from "./services/mappers/message.mapper";

@Module({
  imports: [
    TypeOrmModule.forFeature([Conversation, Message, Offer]),
    UsersModule,
    OffersModule,
    NotificationsModule,
    LoggerModule,
  ],
  providers: [ChatService, MessageMapper],
  controllers: [ChatController],
  exports: [ChatService],
})
export class ChatModule {}
