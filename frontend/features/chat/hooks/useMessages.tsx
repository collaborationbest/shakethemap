// features/chat/hooks/useMessages.ts (version simplifiée)
import { useEffect, useState } from "react";
import { chatService } from "@/features/chat/services/chatService";
import type { Message } from "@/features/chat/types";
import { ApiError } from "@/lib/api/http";

interface UseMessagesReturn {
  messages: Message[];
  loading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
}

export function useMessages(conversationId: string): UseMessagesReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = async () => {
    try {
      setError(null);
      setLoading(true);

      const data = await chatService.getMessages(conversationId);

      // Parser les dates des messages (format ISO: 2025-10-12T17:23:44.030Z)
      const messagesWithParsedDates = (data.messages || []).map((message) => {
        const parsedCreatedAt = new Date(message.createdAt);
        const parsedUpdatedAt = new Date(message.updatedAt);

        return {
          ...message,
          createdAt: parsedCreatedAt,
          updatedAt: parsedUpdatedAt,
        };
      });

      setMessages(messagesWithParsedDates);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (content: string) => {
    try {
      const newMessage = await chatService.sendMessage(conversationId, content);

      // Parser les dates du nouveau message
      const messageWithParsedDates = {
        ...newMessage,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      console.log("Message with parsed dates:", messageWithParsedDates);

      setMessages((prev) => [...prev, messageWithParsedDates]);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Erreur lors de l'envoi du message";
      setError(message);
      throw err;
    }
  };

  useEffect(() => {
    if (conversationId) {
      fetchMessages();
    }
  }, [conversationId]);

  return {
    messages,
    loading,
    error,
    sendMessage,
  };
}
