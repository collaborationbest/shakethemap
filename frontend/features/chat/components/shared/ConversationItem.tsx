// features/chat/components/shared/ConversationItem.tsx

import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Check, CheckCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Conversation } from "@/features/chat/types/conversation";
import { ConversationStatus } from "@/features/chat/types/conversationStatus";

interface ConversationItemProps {
  conversation: Conversation;
  isSelected: boolean;
  onSelect: (conversation: Conversation) => void;
  currentUserId: string;
}

export function ConversationItem({
  conversation,
  isSelected,
  onSelect,
  currentUserId,
}: ConversationItemProps) {
  const t = useTranslations("chat");
  // Trouver l'autre participant (celui qui n'est pas l'utilisateur actuel)
  const otherParticipant = conversation.participants.find(
    (participant) => participant.id !== currentUserId,
  );

  // Déterminer si le dernier message a été lu
  const isLastMessageRead = conversation.lastMessage?.readBy?.some(
    (readBy: any) => readBy.id !== currentUserId,
  );
  const isLastMessageFromCurrentUser = conversation.lastMessage?.sender?.id === currentUserId;

  // Formater la date du dernier message
  const formattedTime = conversation.lastMessage
    ? formatDistanceToNow(new Date(conversation.lastMessage.createdAt), {
        addSuffix: true,
        locale: fr,
      })
    : "";

  // Tronquer le texte du dernier message
  const truncateMessage = (text: string, maxLength: number = 35) => {
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className={`flex cursor-pointer items-center border-gray-100 border-b p-4 transition-colors ${
        isSelected ? "border-blue-200 bg-blue-50" : "hover:bg-gray-50"
      }
      `}
      onClick={() => onSelect(conversation)}
      onContextMenu={handleContextMenu}
    >
      {/* Avatar */}
      <Avatar>
        <AvatarImage src={otherParticipant?.avatar} />
        <AvatarFallback />
      </Avatar>

      {/* Contenu */}
      <div className="min-w-0 flex-1 pl-2">
        {/* Ligne supérieure : nom et date */}
        <div className="mb-1 flex items-center justify-between">
          <h3 className="truncate font-semibold text-gray-900 text-sm">
            {otherParticipant?.name || t("item.user_placeholder")}
          </h3>
          <span className="ml-2 flex-shrink-0 text-gray-500 text-xs">{formattedTime}</span>
        </div>

        {/* Ligne inférieure : dernier message et indicateurs */}
        <div className="flex items-center justify-between">
          <p
            className={`flex items-center truncate text-sm ${
              conversation.unreadCount > 0 ? "font-medium text-gray-900" : "text-gray-600"
            }`}
          >
            {isLastMessageFromCurrentUser && (
              <span className="mr-1 inline-flex">
                {isLastMessageRead ? (
                  <CheckCheck className="h-4 w-4 text-blue-500" />
                ) : (
                  <Check className="h-4 w-4 text-gray-400" />
                )}
              </span>
            )}
            {conversation.lastMessage
              ? truncateMessage(conversation.lastMessage.content)
              : t("item.no_message")}
          </p>

          {/* Indicateurs */}
          <div className="ml-2 flex flex-shrink-0 items-center gap-1">
            {conversation.unreadCount > 0 && (
              <span className="flex h-5 w-5 min-w-[20px] items-center justify-center rounded-full bg-blue-600 text-white text-xs">
                {conversation.unreadCount}
              </span>
            )}

            {conversation.status === ConversationStatus.CLOSED_BY_PRO && (
              <span className="text-gray-400 text-xs">{t("item.closed")}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
