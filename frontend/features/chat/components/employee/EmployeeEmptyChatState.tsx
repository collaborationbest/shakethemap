// features/chat/components/employee/EmployeeEmptyChatState.tsx
import Link from "next/link";
import { useTranslations } from "next-intl";

export function EmployeeEmptyChatState() {
  const t = useTranslations("chat");
  return (
    <div className="flex h-full flex-col items-center justify-center p-8 text-center">
      {/* Icône */}
      <div className="mb-6 rounded-full bg-[#FFED00] p-4">
        <svg
          className="h-12 w-12 text-gray-800"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>

      {/* Titre */}
      <h2 className="mb-3 font-bold text-2xl text-gray-900">{t("empty_state.title")}</h2>

      {/* Description */}
      <p className="mb-8 max-w-md text-gray-600">{t("empty_state.description")}</p>

      {/* Bouton d'action */}
      <Link
        href="/map"
        className="inline-flex items-center rounded-lg bg-[#FFED00] px-6 py-3 font-medium text-gray-800 transition-colors duration-200 hover:opacity-80"
      >
        <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        {t("empty_state.cta")}
      </Link>
    </div>
  );
}
