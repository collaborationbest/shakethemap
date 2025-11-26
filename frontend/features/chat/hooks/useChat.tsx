// features/chat/hooks/useConversations.ts
"use client";

import { useEffect, useState } from "react";
import { chatService } from "../services/chatService";
import type { Conversation } from "../types/conversation";

interface UseConversationsReturn {
  conversations: Conversation[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  hasMore: boolean;
  loadMore: () => Promise<void>;
}

export function useConversations(): UseConversationsReturn {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, _setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchConversations = async (pageNum: number = 1, _append: boolean = false) => {
    try {
      setError(null);
      if (pageNum === 1) {
        setLoading(true);
      }
      const data = await chatService.getConversations();

      console.log("superdata : ", data);

      setConversations(data.conversations);

      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  const refetch = async () => {
    await fetchConversations(1, false);
  };

  const loadMore = async () => {
    if (!hasMore || loading) return;
    await fetchConversations(page + 1, true);
  };

  // Effet pour le chargement initial
  useEffect(() => {
    fetchConversations(1, false);
  }, []);

  // Optimistic update pour le dernier message
  const _updateConversationLastMessage = (conversationId: string, lastMessage: any) => {
    setConversations((prev) =>
      prev
        .map((conv) =>
          conv.id === conversationId
            ? {
                ...conv,
                lastMessage,
                updatedAt: new Date(),
                unreadCount:
                  lastMessage.senderId !== "current-user-id"
                    ? conv.unreadCount + 1
                    : conv.unreadCount,
              }
            : conv,
        )
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    );
  };

  // Marquer une conversation comme lue
  const _markAsRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv)),
    );
  };

  return {
    conversations,
    loading,
    error,
    refetch,
    hasMore,
    loadMore,
  };
}
