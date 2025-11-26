"use client";

import { useTranslations } from "next-intl";
import { OffersWidget } from "@/features/offer/components/OffersWidget";
import { ChatWidget } from "@/features/recruiter/components/ChatWidget";
import { CreditsWidget } from "@/features/recruiter/components/CreditsWidget";
import { MapWidget } from "@/features/recruiter/components/MapWidget";
import { NavigationWidget } from "@/features/recruiter/components/NavigationWidget";
import { useRecruiter } from "../hooks/useRecruiter";

export const Dashboard = () => {
  const { recruiter } = useRecruiter();
  const t = useTranslations("RecruiterDashboard");
  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 ml-0 flex flex-col gap-4 md:mb-8 md:ml-8 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 flex-1">
            <h1
              className="changa-one mb-2 break-words text-3xl text-gray-900 md:text-4xl lg:text-5xl xl:text-[56px]"
              style={{
                fontWeight: 400,
                lineHeight: "100%",
                letterSpacing: "1%",
              }}
            >
              {t("greeting", { name: recruiter?.companyName ?? "" })}
            </h1>
            <p className="text-gray-600 text-sm md:text-base">{t("subtitle")}</p>
          </div>
          <div className="flex-shrink-0 md:ml-8">
            <CreditsWidget />
          </div>
        </div>

        {/* Widgets Grid */}
        <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
          {/* Première ligne */}
          {/* Widget Map - 1/3 de la largeur */}
          <div className="lg:col-span-1">
            <MapWidget />
          </div>

          {/* Widget Notifications - 2/3 de la largeur */}
          <div className="lg:col-span-2">
            <ChatWidget />
          </div>

          {/* Deuxième ligne */}
          {/* Widget Offers - 2/3 de la largeur */}
          <div className="lg:col-span-2">
            <OffersWidget />
          </div>

          {/* Widget Navigation - 1/3 de la largeur */}
          <div className="lg:col-span-1">
            <NavigationWidget />
          </div>
        </div>
      </div>
    </div>
  );
};
