import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface ProChatWaitingForApprovalProps {
  conversationId: string;
  onApprove?: () => void;
  onArchive?: () => void;
}

export function ProChatWaitingForApproval({
  onApprove,
  onArchive,
}: ProChatWaitingForApprovalProps) {
  const t = useTranslations("chat");
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {/* Icône d'attente */}
      <div className="mb-6">
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
            <svg
              className="h-8 w-8 animate-pulse text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          {/* Animation de pulsation autour de l'icône */}
          <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full bg-yellow-200 opacity-20"></div>
        </div>
      </div>

      {/* Titre principal */}
      <h2 className="mb-3 font-semibold text-gray-900 text-xl">{t("pro_waiting.title")}</h2>

      {/* Description */}
      <p className="mb-6 max-w-md text-gray-600 leading-relaxed">{t("pro_waiting.description")}</p>

      {/* Informations supplémentaires */}
      <div className="mb-6 max-w-md rounded-lg border border-yellow-200 bg-yellow-50 p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg
              className="mt-0.5 h-5 w-5 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="text-sm text-yellow-800">
            <p className="mb-1 font-medium">{t("pro_waiting.info_title")}</p>
            <p>{t("pro_waiting.info_text")}</p>
          </div>
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
        <Button
          onClick={onApprove}
          className="flex flex-1 items-center justify-center space-x-2 rounded-lg px-6 py-3 font-medium text-black transition-colors duration-200"
          style={{ backgroundColor: "#FFED00" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#E6D600";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#FFED00";
          }}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{t("pro_waiting.approve")}</span>
        </Button>

        <Button
          onClick={onArchive}
          className="flex flex-1 items-center justify-center space-x-2 rounded-lg px-6 py-3 font-medium text-white transition-colors duration-200"
          style={{ backgroundColor: "#4A2C17" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#3D2412";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#4A2C17";
          }}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 8l4-4 4 4m0 0l4 4-4 4m-4-4h8"
            />
          </svg>
          <span>{t("pro_waiting.archive")}</span>
        </Button>
      </div>

      {/* Indicateur de statut */}
      <div className="mt-6 flex items-center space-x-2 text-gray-500 text-sm">
        <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-400"></div>
        <span>{t("pro_waiting.status_waiting")}</span>
      </div>
    </div>
  );
}
