// app/(dashboard)/employee/chat/layout.tsx
"use client";
import { useParams } from "next/navigation";
import { ConversationList } from "@/features/chat/components/shared/ConversationList";
import { useConversations } from "@/features/chat/hooks/useChat";
import { ConversationListProvider } from "@/features/chat/wrappers/ConversationListProvider";
import { useIsMobile } from "@/hooks/use-mobile";

export default function EmployeeChatLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const params = useParams();
  const isDetail = !!params.conversationId;

  return (
    <ConversationListProvider>
      <div className="flex h-full">
        {isMobile ? (
          isDetail ? (
            <div className="relative flex-1">{children}</div>
          ) : (
            <ConversationListWrapper isFull={isMobile} />
          )
        ) : (
          <>
            <ConversationListWrapper isFull={isMobile} />
            <div className="relative flex-1">{children}</div>
          </>
        )}
      </div>
    </ConversationListProvider>
  );
}

function ConversationListWrapper({ isFull }: { isFull: boolean }) {
  const { conversations, loading } = useConversations();
  const params = useParams();
  const selectedConversationId = params.conversationId as string;

  const handleConversationSelect = (conversation: any) => {
    window.location.href = `/chat/${conversation.id}`;
  };

  return (
    <ConversationList
      conversations={conversations}
      selectedConversationId={selectedConversationId}
      onConversationSelect={handleConversationSelect}
      loading={loading}
      width={isFull ? "w-full" : "w-80"}
    />
  );
}
