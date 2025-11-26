// features/chat/components/shared/MessageBubble.tsx

import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Check, CheckCheck } from "lucide-react";
import type { Message } from "@/features/chat/types";

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

export function MessageBubble({ message, isOwnMessage }: MessageBubbleProps) {
  // Vérifier si la date est valide
  let messageDate: Date;

  if (message.createdAt instanceof Date) {
    messageDate = message.createdAt;
  } else if (typeof message.createdAt === "string") {
    messageDate = new Date(message.createdAt);
  } else {
    messageDate = new Date();
  }

  const isValidDate = !Number.isNaN(messageDate.getTime());

  const time = isValidDate ? format(messageDate, "HH:mm", { locale: fr }) : "--:--";

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs rounded-2xl px-4 py-2 lg:max-w-md ${
          isOwnMessage
            ? "rounded-br-none bg-blue-600 text-white"
            : "rounded-bl-none bg-gray-200 text-gray-900"
        }
        `}
      >
        <p className="whitespace-pre-wrap text-sm">{message.content}</p>
        <div
          className={`mt-1 flex items-center justify-end gap-2 text-xs ${
            isOwnMessage ? "text-blue-100" : "text-gray-500"
          }`}
        >
          {time}
          {isOwnMessage && (
            <span>
              {message.readBy && message.readBy.length > 1 ? (
                <CheckCheck className="h-4 w-4" />
              ) : (
                <Check className="h-4 w-4" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
