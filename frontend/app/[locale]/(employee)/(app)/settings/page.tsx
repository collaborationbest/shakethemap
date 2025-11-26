"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function SettingsPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const t = useTranslations("Settings");

  const handlePersonalInfo = () => {
    console.log(t("personal_info"));
    router.push("/personal-info");
  };

  const handlePrivacyPolicy = () => {
    console.log(t("privacy_policy"));
    // router.push("/privacy-policy");
  };

  const handleTermsOfService = () => {
    console.log(t("terms_of_service"));
    // router.push("/terms-of-service");
  };

  const handleLogout = () => {
    console.log(t("logout"));
    logout();
    router.push("/");
  };

  return (
    <div className="h-full p-3 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header with back button */}
        <div className="mb-4 flex items-center gap-2 md:mb-8 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="flex-shrink-0 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
          </Button>
          <div className="min-w-0">
            <h1 className="changa-one truncate font-bold text-2xl text-gray-900 md:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-0.5 truncate text-gray-600 text-xs md:mt-1 md:text-base">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-4 md:space-y-8">
          {/* Navigation links */}
          <div className="flex flex-col items-start gap-2 md:gap-4">
            <Button
              variant="ghost"
              onClick={handlePersonalInfo}
              className="!h-10 md:!h-auto w-full justify-start text-sm md:w-auto md:text-base"
            >
              {t("personal_info")}
              <img
                src="/icon-arrow-right.svg"
                alt={t("personal_info")}
                className="ml-2 h-3 w-3 md:h-4 md:w-4"
              />
            </Button>

            <Button
              variant="ghost"
              onClick={handlePrivacyPolicy}
              className="!h-10 md:!h-auto w-full justify-start text-sm md:w-auto md:text-base"
            >
              {t("privacy_policy")}
              <img
                src="/icon-redirect.svg"
                alt={t("privacy_policy")}
                className="ml-2 h-3 w-3 md:h-4 md:w-4"
              />
            </Button>

            <Button
              variant="ghost"
              onClick={handleTermsOfService}
              className="!h-10 md:!h-auto w-full justify-start text-sm md:w-auto md:text-base"
            >
              {t("terms_of_service")}
              <img
                src="/icon-redirect.svg"
                alt={t("terms_of_service")}
                className="ml-2 h-3 w-3 md:h-4 md:w-4"
              />
            </Button>

            <Button
              variant="ghost"
              onClick={handleLogout}
              className="!h-10 md:!h-auto w-full justify-start text-red-600 text-sm md:w-auto md:text-base"
            >
              {t("logout")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
