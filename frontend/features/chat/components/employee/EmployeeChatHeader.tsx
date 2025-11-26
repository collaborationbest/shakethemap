// features/chat/components/employee/EmployeeChatHeader.tsx

import { ArrowLeft, EyeIcon, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Conversation } from "@/features/chat/types/conversation";
import { useIsMobile } from "@/hooks/use-mobile";

interface EmployeeChatHeaderProps {
  conversation: Conversation;
  onBack?: () => void;
  userId: string;
}

export function EmployeeChatHeader({ conversation, onBack, userId }: EmployeeChatHeaderProps) {
  const router = useRouter();
  const isMobile = useIsMobile();
  const t = useTranslations("chat");

  // Trouver l'autre participant (le candidat)
  const otherParticipant = conversation.participants.find(
    (participant) => participant.id !== userId,
  );

  const handleViewOffer = () => {
    router.push(`/offer/${conversation.jobOfferId}`);
  };

  return (
    <div className="border-gray-200 border-b bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isMobile && onBack && (
            <Button onClick={onBack} className="rounded p-2 hover:bg-gray-100 lg:hidden">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          <Avatar>
            <AvatarImage src={otherParticipant?.avatar} />
            <AvatarFallback />
          </Avatar>

          <div>
            <h2 className="font-semibold text-gray-900">
              {otherParticipant?.name || t("header.user_placeholder")}
            </h2>
            <p className="text-gray-500 text-sm">
              {conversation.status === "waitingForProApproval"
                ? t("header.status.waiting_for_approval")
                : conversation.status === "open"
                  ? t("header.status.open")
                  : conversation.status === "closedByPro" ||
                      conversation.status === "closedByEmployee"
                    ? t("header.status.closed")
                    : t("header.status.unknown")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleViewOffer}
            className="flex items-center gap-2 rounded-2xl border-2 border-[#1D0F02] bg-white px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-gray-50"
            style={{
              borderRadius: "1rem",
              border: "2px solid #1D0F02",
              background: "#FFF",
            }}
            title={t("header.view_offer_title")}
          >
            <span className="hidden sm:inline">{t("header.view_offer_label")}</span>
            <EyeIcon className="h-4 w-4" />
          </Button>

          <Button className="rounded-lg p-2 hover:bg-gray-100">
            <MoreVertical className="h-5 w-5 text-gray-600" />
          </Button>
        </div>
      </div>
    </div>
  );
}
