import type { SendMessageResponseDto } from "@chat/dtos/send-message-response.dto";
import type { Message } from "@chat/entities/message.entity";
import { Injectable } from "@nestjs/common";

// chat/services/mappers/message.mapper.ts
@Injectable()
export class MessageMapper {
  toSendMessageResponseDto(message: Message): SendMessageResponseDto {
    return {
      id: message.id,
      content: message.content,
      type: message.type,
      senderId: message.sender.id,
      conversationId: message.conversation.id,
      readBy: message.readBy.map((user) => user.id),
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
    };
  }

  toSendMessageResponseDtoList(messages: Message[]): SendMessageResponseDto[] {
    return messages.map((message) => this.toSendMessageResponseDto(message));
  }
}
