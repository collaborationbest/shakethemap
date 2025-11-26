// features/chat/hooks/useConversation.ts
import { useEffect, useState } from "react";
import { chatService } from "../services/chatService";
import type { Conversation } from "../types/conversation";

interface UseConversationReturn {
  conversation: Conversation | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useConversation(conversationId: string): UseConversationReturn {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchConversation = async () => {
    if (!conversationId) return;

    try {
      setError(null);
      setLoading(true);

      const data = await chatService.getConversation(conversationId);

      setConversation(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
      setConversation(null);
    } finally {
      setLoading(false);
    }
  };

  const refetch = async () => {
    await fetchConversation();
  };

  useEffect(() => {
    console.log("use effect conversation", conversationId);
    fetchConversation();
  }, [conversationId]);

  return {
    conversation,
    loading,
    error,
    refetch,
  };
}
