import type { Message } from "@chat/entities/message.entity";
import type { UserSummaryResponseDto } from "@users/dtos/user-summary-response.dto";
import type { ConversationStatus } from "../entities/conversation-status.enum";

export interface ConversationResponseDto {
  id: string;
  participants: UserSummaryResponseDto[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: Date;
  createdAt: Date;
  status: ConversationStatus;
  jobOfferId: string;
  jobOfferUrl: string;
}
