// features/chat/components/shared/ChatInterface.tsx
"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { LoadingSpinner } from "@/features/chat/components/shared/LoadingSpinner";
import { MessageInput } from "@/features/chat/components/shared/MessageInput";
import { MessageList } from "@/features/chat/components/shared/MessageList";
import { useConversation } from "@/features/chat/hooks/useConversation";
import { useMessages } from "@/features/chat/hooks/useMessages";
import { chatService } from "@/features/chat/services/chatService";
import { ConversationStatus } from "@/types/conversations/ConversationsStatus";
import { UserRole } from "@/types/users/userRole";
import { EmployeeChatHeader } from "../employee/EmployeeChatHeader";
import { EmployeeChatWaitingForApproval } from "../employee/EmployeeChatWaitingForApproval";
import { ProChatHeader } from "../pro/ProChatHeader";
import { ProChatWaitingForApproval } from "../pro/ProChatWaitingForApproval";

interface ChatInterfaceProps {
  conversationId: string;
}

export function ChatInterface({ conversationId }: ChatInterfaceProps) {
  const { user } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);
  const t = useTranslations("chat");
  const router = useRouter();

  const {
    messages,
    loading: messagesLoading,
    error: messagesError,
    sendMessage,
  } = useMessages(conversationId);

  const {
    conversation,
    loading: conversationLoading,
    error: conversationError,
    refetch: refetchConversation,
  } = useConversation(conversationId);

  const isWaitingForApproval = conversation?.status === ConversationStatus.WAITING_FOR_PRO_APPROVAL;
  const isClosed =
    conversation?.status === ConversationStatus.CLOSED_BY_PRO ||
    conversation?.status === ConversationStatus.CLOSED_BY_EMPLOYEE;

  // Fonction pour approuver la conversation
  const handleApproveConversation = async () => {
    if (!conversationId || isUpdating) return;

    try {
      setIsUpdating(true);
      await chatService.updateConversationStatus(conversationId, ConversationStatus.OPEN);
      await refetchConversation(); // Recharger les données de la conversation
    } catch (error) {
      console.error("Erreur lors de l'approbation de la conversation:", error);
      // Ici vous pourriez ajouter une notification d'erreur
    } finally {
      setIsUpdating(false);
    }
  };

  // Fonction pour archiver la conversation
  const handleArchiveConversation = async () => {
    if (!conversationId || isUpdating) return;

    try {
      setIsUpdating(true);
      await chatService.updateConversationStatus(conversationId, ConversationStatus.CLOSED_BY_PRO);
      await refetchConversation(); // Recharger les données de la conversation
    } catch (error) {
      console.error("Erreur lors de l'archivage de la conversation:", error);
      // Ici vous pourriez ajouter une notification d'erreur
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {}, [messages, conversation]);

  if (conversationLoading) {
    return (
      <div className="flex h-full flex-col">
        <div className="border-gray-200 border-b p-4">
          <div className="h-6 w-1/3 animate-pulse rounded bg-gray-200"></div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (conversationError || !conversation) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
        <div className="mb-4 text-red-600">
          <span className="text-2xl">⚠️</span>
        </div>
        <h2 className="mb-2 font-semibold text-gray-900 text-xl">
          {t("interface.not_found_title")}
        </h2>
        <p className="mb-4 text-gray-600">
          {conversationError || t("interface.not_found_description")}
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col">
      {/* En-tête de la conversation */}
      {user?.role === UserRole.EMPLOYEE && (
        <EmployeeChatHeader
          conversation={conversation}
          onBack={() => router.back()}
          userId={user?.id}
        />
      )}
      {user?.role === UserRole.PRO && (
        <ProChatHeader conversation={conversation} onBack={() => router.back()} />
      )}

      {/* Liste des messages */}
      <div className="relative flex-1 overflow-y-auto">
        {/* Overlay d'attente d'approbation au centre */}
        {isWaitingForApproval && user?.role === UserRole.EMPLOYEE && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
            <EmployeeChatWaitingForApproval />
          </div>
        )}
        {isWaitingForApproval && user?.role === UserRole.PRO && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
            <ProChatWaitingForApproval
              conversationId={conversationId}
              onApprove={handleApproveConversation}
              onArchive={handleArchiveConversation}
            />
          </div>
        )}

        <MessageList
          messages={messages}
          loading={messagesLoading}
          error={messagesError}
          currentUserId={user?.id}
        />
      </div>

      {/* Input pour envoyer des messages */}
      <div className="border-gray-200 border-t p-4">
        <MessageInput
          onSendMessage={sendMessage}
          disabled={messagesLoading || isClosed}
          placeholder={t("interface.input_placeholder")}
        />
      </div>
    </div>
  );
}
