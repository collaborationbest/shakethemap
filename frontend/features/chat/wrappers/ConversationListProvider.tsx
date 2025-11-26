// app/(dashboard)/employee/chat/ConversationListProvider.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Conversation } from "@/features/chat/types/conversation";

interface ConversationListContextType {
  conversations: Conversation[];
  loading: boolean;
  error: string | null;
  selectedConversationId?: string;
  refetch: () => Promise<void>;
  markAsRead: (conversationId: string) => void;
}

const ConversationListContext = createContext<ConversationListContextType | undefined>(undefined);

export function ConversationListProvider({
  children,
  initialConversations = [],
}: {
  children: React.ReactNode;
  initialConversations?: Conversation[];
}) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [loading, setLoading] = useState(!initialConversations.length);
  const [error, setError] = useState<string | null>(null);

  const fetchConversations = async () => {
    try {
      setError(null);
      setLoading(true);

      const response = await fetch("/api/chat/conversations");

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des conversations");
      }

      const data = await response.json();
      setConversations(data.conversations);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv)),
    );
  };

  // Chargement initial si pas de données initiales
  useEffect(() => {
    if (!initialConversations.length) {
      fetchConversations();
    }
  }, [initialConversations.length]);

  return (
    <ConversationListContext.Provider
      value={{
        conversations,
        loading,
        error,
        refetch: fetchConversations,
        markAsRead,
      }}
    >
      {children}
    </ConversationListContext.Provider>
  );
}

export const useConversationList = () => {
  const context = useContext(ConversationListContext);
  if (context === undefined) {
    throw new Error("useConversationList must be used within a ConversationListProvider");
  }
  return context;
};
