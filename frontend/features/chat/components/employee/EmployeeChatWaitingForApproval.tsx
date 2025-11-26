import { useTranslations } from "next-intl";

export function EmployeeChatWaitingForApproval() {
  const t = useTranslations("chat");
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {/* Icône d'attente */}
      <div className="mb-6">
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
            <svg
              className="h-8 w-8 animate-pulse text-blue-600"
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
          <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full bg-blue-200 opacity-20"></div>
        </div>
      </div>

      {/* Titre principal */}
      <h2 className="mb-3 font-semibold text-gray-900 text-xl">{t("employee_waiting.title")}</h2>

      {/* Description */}
      <p className="mb-6 max-w-md text-gray-600 leading-relaxed">
        {t("employee_waiting.description")}
      </p>

      {/* Informations supplémentaires */}
      <div className="max-w-md rounded-lg border border-blue-200 bg-blue-50 p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg
              className="mt-0.5 h-5 w-5 text-blue-600"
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
          <div className="text-blue-800 text-sm">
            <p className="mb-1 font-medium">{t("employee_waiting.info_title")}</p>
            <p>{t("employee_waiting.info_text")}</p>
          </div>
        </div>
      </div>

      {/* Indicateur de statut */}
      <div className="mt-6 flex items-center space-x-2 text-gray-500 text-sm">
        <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-400"></div>
        <span>{t("employee_waiting.status_waiting")}</span>
      </div>
    </div>
  );
}
