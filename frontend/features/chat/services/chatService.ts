// features/chat/services/chatService.ts

import type { Conversation, Message } from "@/features/chat/types";
import { ApiError, apiFetch } from "@/lib/api/http";

export const chatService = {
  // Conversations
  async getConversations(): Promise<{ conversations: Conversation[] }> {
    const { data } = await apiFetch<{ conversations: Conversation[] }>("/chat/conversations");
    return data;
  },

  async getConversation(id: string): Promise<Conversation> {
    try {
      const { data } = await apiFetch<Conversation>(`/chat/conversations/${id}`);
      return data;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        throw new Error("Conversation non trouvée");
      }
      throw error;
    }
  },

  // Messages
  async getMessages(conversationId: string): Promise<{ messages: Message[] }> {
    const { data } = await apiFetch<{ messages: Message[] }>(
      `/chat/conversations/${conversationId}/messages`,
    );
    return data;
  },

  async sendMessage(conversationId: string, content: string): Promise<Message> {
    const { data } = await apiFetch<Message>(`/chat/conversations/${conversationId}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
    });
    return data;
  },

  // Mise à jour du statut de conversation
  async updateConversationStatus(conversationId: string, status: string): Promise<void> {
    await apiFetch(`/chat/conversations/${conversationId}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  },
};
