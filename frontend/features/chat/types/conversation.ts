// features/chat/types/conversation.ts

import type { UserSummary } from "@/types/users/userSummary";
import type { ConversationStatus } from "./conversationStatus";
import type { Message } from "./message";

export interface Conversation {
  id: string;
  participants: UserSummary[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: Date;
  createdAt: Date;
  status: ConversationStatus;
  jobOfferId: string;
  jobOfferUrl: string;
}
