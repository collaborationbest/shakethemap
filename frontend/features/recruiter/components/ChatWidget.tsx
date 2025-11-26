"use client";

import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useConversations } from "@/features/chat/hooks/useChat";

export function ChatWidget() {
  const t = useTranslations("RecruiterDashboard");
  const { conversations, loading, error } = useConversations();

  const getOtherParticipant = (conversation: any) => {
    // Retourne le premier participant qui n'est pas l'utilisateur actuel
    // Dans un cas réel, il faudrait filtrer par l'ID de l'utilisateur connecté
    return conversation.participants[0];
  };

  const formatLastMessageTime = (date: Date) => {
    try {
      return formatDistanceToNow(new Date(date), {
        addSuffix: true,
        locale: fr,
      });
    } catch {
      return "";
    }
  };

  const truncateMessage = (message: string, maxLength: number = 50) => {
    if (!message) return t("messages.no_message");
    return message.length > maxLength ? `${message.substring(0, maxLength)}...` : message;
  };

  return (
    <Card className={conversations.length === 0 ? "h-auto" : "h-auto md:h-[400px]"}>
      <CardHeader className="px-4 pt-4 pb-4 md:px-6">
        <CardTitle className="flex items-center justify-between gap-2 font-semibold text-base md:text-xl">
          <div className="flex min-w-0 items-center gap-2">
            <MessageCircle className="h-4 w-4 flex-shrink-0 md:h-5 md:w-5" />
            <span className="truncate">{t("messages.title")}</span>
          </div>
          <Link
            href="/fr/r/chat"
            className="basic-link flex flex-shrink-0 items-center gap-1 whitespace-nowrap text-xs md:text-base"
          >
            {t("messages.view_all")}
            <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea
          className={`px-4 md:px-6 ${conversations.length === 0 ? "h-auto" : "h-[250px] md:h-[300px]"}`}
        >
          {loading ? (
            <div className="flex h-[150px] items-center justify-center md:h-[250px]">
              <p className="text-gray-500 text-sm">{t("messages.loading")}</p>
            </div>
          ) : error ? (
            <div className="flex h-[150px] items-center justify-center md:h-[250px]">
              <p className="text-red-500 text-sm">{t("messages.error_title")}</p>
            </div>
          ) : conversations.length === 0 ? (
            <div className="flex h-[120px] flex-col items-center justify-center gap-2 md:h-[200px]">
              <MessageCircle className="h-10 w-10 text-gray-300 md:h-12 md:w-12" />
              <p className="px-4 text-center text-gray-500 text-xs md:text-sm">
                {t("messages.empty_title")}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {conversations.slice(0, 4).map((conversation) => {
                const otherUser = getOtherParticipant(conversation);
                return (
                  <Link
                    key={conversation.id}
                    href={`/fr/r/chat/${conversation.id}`}
                    className="cursor-pointer rounded-2xl border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200">
                        <Avatar className={`h-24 w-24 flex-shrink-0`}>
                          <AvatarImage
                            src={
                              otherUser.avatar
                                ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${otherUser.avatar}`
                                : "/icon-profile-default-navbar.svg"
                            }
                            className="object-contain"
                            alt={otherUser?.name || t("messages.user_placeholder")}
                          />
                          <AvatarFallback className="font-bold text-3xl md:text-lg">
                            {otherUser?.name?.[0] || t("messages.user_placeholder")}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.unreadCount > 0 && (
                          <div className="-right-1 -top-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-red-500 font-bold text-white text-xs">
                            {conversation.unreadCount}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="truncate font-semibold text-gray-900 text-sm">
                            {otherUser?.name || t("messages.user_placeholder")}
                          </h4>
                          {conversation.lastMessage && (
                            <span className="whitespace-nowrap text-gray-500 text-xs">
                              {formatLastMessageTime(conversation.lastMessage.createdAt)}
                            </span>
                          )}
                        </div>
                        <p
                          className={`mt-1 truncate text-xs ${
                            conversation.unreadCount > 0
                              ? "font-semibold text-gray-900"
                              : "text-gray-600"
                          }`}
                        >
                          {conversation.lastMessage
                            ? truncateMessage(conversation.lastMessage.content)
                            : t("messages.start_conversation")}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
