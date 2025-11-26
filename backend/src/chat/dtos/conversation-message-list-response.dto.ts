export class ConversationMessageListResponseDto {
  messages: MessageResponseDto[];
}

export class MessageResponseDto {
  content: string;
  senderId: string;
  conversationId: string;
  createdAt: Date;
  updatedAt: Date;
  readBy: string[]; // Array of user IDs who read the message
  type: "text" | "file" | "system";
}
