// features/chat/components/shared/MessageList.tsx

import { useTranslations } from "next-intl";
import type { Message } from "@/features/chat/types";
import { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: Message[];
  loading?: boolean;
  error?: string | null;
  currentUserId?: string;
}

export function MessageList({ messages, loading, error, currentUserId }: MessageListProps) {
  const t = useTranslations("chat");
  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-blue-600 border-b-2"></div>
          <p className="mt-2 text-gray-600">{t("messages.loading")}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center text-red-600">
          <p>
            {t("messages.error")}: {error}
          </p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center text-gray-500">
          <p>{t("item.no_message")}</p>
          <p className="text-sm">{t("messages.empty_subtitle")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4">
      {messages.map((message, index) => (
        <MessageBubble
          key={
            message.id
              ? `${message.id}`
              : `${message.senderId}-${
                  message.createdAt instanceof Date
                    ? message.createdAt.getTime()
                    : new Date(message.createdAt).getTime()
                }-${index}`
          }
          message={message}
          isOwnMessage={message.senderId === currentUserId}
        />
      ))}
    </div>
  );
}
