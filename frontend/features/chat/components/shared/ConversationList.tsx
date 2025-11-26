// features/chat/components/shared/ConversationList.tsx
"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/features/auth";
import { ConversationItem } from "@/features/chat/components/shared/ConversationItem";
import type { Conversation } from "@/features/chat/types/conversation";

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversationId?: string;
  onConversationSelect: (conversation: Conversation) => void;
  loading?: boolean;
  width?: string;
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onConversationSelect,
  loading = false,
  width = "w-80",
}: ConversationListProps) {
  const t = useTranslations("chat");
  // Trier par date du dernier message
  const sortedConversations = conversations.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
  const { user } = useAuth();

  if (loading) {
    return (
      <div className={`hidden h-full ${width} flex-col border-gray-200 border-r bg-white md:flex`}>
        <div className="border-gray-200 border-b p-4">
          <div className="h-10 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="flex-1 space-y-2 p-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-full ${width} flex-col border-gray-200 border-r bg-white`}>
      {/* Header simple */}
      <div className="border-gray-200 border-b p-4">
        <h2 className="font-semibold text-gray-900 text-lg">{t("list.title")}</h2>
      </div>

      {/* Liste des conversations */}
      <div className="flex-1 overflow-y-auto">
        {sortedConversations.length === 0 ? (
          <div className="flex h-32 flex-col items-center justify-center text-gray-500">
            <p className="text-sm">{t("list.empty")}</p>
          </div>
        ) : (
          sortedConversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              isSelected={conversation.id === selectedConversationId}
              onSelect={onConversationSelect}
              currentUserId={user?.id || ""}
            />
          ))
        )}
      </div>
    </div>
  );
}
