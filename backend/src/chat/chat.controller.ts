import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { BaseResponseDto } from "../_common/base-response.dto";
import { ConversationListResponseDto } from "./dtos/conversation-list-response.dto";
import { ConversationResponseDto } from "./dtos/conversation-response.dto";
import { CreateConversationDto } from "./dtos/create-conversation.dto";
import { SendMessageDto } from "./dtos/send-message.dto";
import { SendMessageResponseDto } from "./dtos/send-message-response.dto";
import { ConversationStatus } from "./entities/conversation-status.enum";
import { ChatService } from "./services/chat.service";

@Controller("chat")
@UseGuards(AuthGuard("jwt"))
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("conversations")
  async createConversation(
    @Body() dto: CreateConversationDto,
    @Req() req: any,
  ): Promise<BaseResponseDto> {
    const result = await this.chatService.createConversation(
      req.user.id,
      dto.offerId,
      dto.firstMessage,
    );

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Put("conversations/:id/status")
  async updateConversationStatus(
    @Param("id", new ParseUUIDPipe()) conversationId: string,
    @Body("status") status: ConversationStatus,
    @Req() req: any,
  ): Promise<BaseResponseDto> {
    const result = await this.chatService.updateConversationStatus(
      conversationId,
      status,
      req.user.id,
    );

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get("conversations")
  async getConversations(@Req() req: any): Promise<BaseResponseDto<ConversationListResponseDto>> {
    console.log("Getting conversations for user:", req.user.id);
    // const result = await this.chatService.getConversations(req.user.id);
    const result = await this.chatService.getConversationList(req.user.id);
    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get("conversations/:id")
  async getConversation(
    @Param("id", new ParseUUIDPipe()) conversationId: string,
    @Req() req: any,
  ): Promise<BaseResponseDto<ConversationResponseDto>> {
    const result = await this.chatService.getConversation(conversationId, req.user.id);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Post("conversations/:id/messages")
  async sendMessage(
    @Param("id", new ParseUUIDPipe()) conversationId: string,
    @Body() dto: SendMessageDto,
    @Req() req: any,
  ): Promise<BaseResponseDto<SendMessageResponseDto>> {
    const message = await this.chatService.sendMessage(conversationId, req.user.id, dto);

    return {
      data: message,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get("conversations/:id/messages")
  async getMessages(
    @Param("id", new ParseUUIDPipe()) conversationId: string,
    @Req() req: any,
  ): Promise<BaseResponseDto> {
    const result = await this.chatService.getMessages(conversationId, req.user.id);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }
}
