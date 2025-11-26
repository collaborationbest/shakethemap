"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { marketingApi } from "@/lib/api/marketing";

export default function DavidSonerCollabPage() {
  const t = useTranslations("DavidSonerCollab");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await marketingApi.addToWaitingList({
        email,
        role: "employee",
        source: "David Soner x ShakeTheMap",
      });
      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message || t("error_generic"));
    } finally {
      setIsLoading(false);
    }
  };

  const backToHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-3 py-6 sm:px-4 sm:py-8 md:py-12">
      <div className="w-full max-w-2xl rounded-xl bg-white p-4 shadow-xl sm:rounded-2xl sm:p-6 sm:shadow-2xl md:p-8 lg:p-12">
        {!isSubmitted ? (
          <>
            <h1 className="titre mb-6 text-center text-xl leading-tight sm:mb-8 sm:text-3xl md:text-4xl lg:text-5xl">
              {t("title")}
            </h1>

            <div className="texte-normal mb-6 space-y-4 text-base leading-relaxed sm:mb-8 sm:space-y-6 sm:text-lg">
              <p>{t("description_1")}</p>
              <p>
                {t("description_2_prefix")}{" "}
                <a
                  href="https://www.davidsoner.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words font-semibold text-blue-600 hover:underline"
                >
                  {t("david_soner_name")}
                </a>
                {t("description_2_suffix")}
              </p>
              <p>{t("description_3")}</p>
              <p className="texte-important">{t("description_4")}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("email_placeholder")}
                  required
                  className="w-full rounded-lg border-2 border-gray-300 px-3 py-2.5 text-sm transition-colors focus:border-[#FFED00] focus:outline-none sm:px-4 sm:py-3 sm:text-base"
                />
              </div>

              {error && <p className="text-red-600 text-xs sm:text-sm">{error}</p>}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 text-sm sm:py-3 sm:text-base"
                style={{ backgroundColor: "#FFED00", color: "#000" }}
              >
                {isLoading ? t("button_loading") : t("button_submit")}
              </Button>
            </form>
          </>
        ) : (
          <div className="space-y-4 text-center sm:space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 sm:h-20 sm:w-20">
              <svg
                className="h-8 w-8 text-green-600 sm:h-10 sm:w-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="sous-titre text-2xl leading-tight sm:text-3xl md:text-4xl">
              {t("success_title")}
            </h2>

            <div className="space-y-3 sm:space-y-4">
              <p className="texte-normal text-base sm:text-lg">{t("success_message_1")}</p>
              <p className="texte-normal text-base sm:text-lg">{t("success_message_2")}</p>
            </div>

            <Button
              onClick={backToHome}
              className="mt-6 w-full px-6 py-2.5 sm:mt-8 sm:w-auto sm:py-3"
              variant="outline"
            >
              {t("button_back_home")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
