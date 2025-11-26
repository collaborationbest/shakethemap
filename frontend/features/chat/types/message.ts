export interface Message {
  id: string;
  content: string;
  senderId: string;
  conversationId: string;
  createdAt: Date;
  updatedAt: Date;
  readBy: string[]; // Array of user IDs who read the message
  type: "text" | "file" | "system";
  metadata?: {
    fileName?: string;
    fileSize?: number;
    fileUrl?: string;
    systemAction?: string;
  };
  sender?: {
    id: string;
  };
}
