"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/features/profile/types/profile";
import { getDisplayName } from "@/lib/utils/format-name";
import { ApplicationsWidget } from "../../application/components/ApplicationsWidget";
import { NavigationWidget } from "./NavigationWidget";
import { ProfileWidget } from "./ProfileWidget";
import { SearchWidget } from "./SearchWidget";

export function Dashboard({ profile }: { profile: Profile | null }) {
  const t = useTranslations("ClientDashboard");

  return (
    <div className="flex min-h-screen flex-col p-3 md:box-border md:h-full md:p-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col md:h-full">
        {/* Header */}
        <div className="mb-3 flex items-start justify-between md:mb-8">
          <div>
            <h1 className="changa-one mb-1 text-gray-900 text-xl md:mb-2 md:text-4xl lg:text-5xl">
              {t("greeting", { name: getDisplayName(profile) })}
            </h1>
            <p className="text-gray-600 text-xs md:text-base">{t("subtitle")}</p>
          </div>
        </div>

        {/* Widgets Grid */}
        <div className="flex flex-1 flex-col gap-3 md:grid md:grid-cols-1 md:gap-6 lg:grid-cols-3">
          {/* Mobile: Ordre optimisé */}
          {/* Desktop: Colonne gauche (2/3) */}
          <div className="flex flex-col gap-3 md:gap-6 lg:col-span-2">
            {/* Profile Widget en premier sur mobile */}
            <div className="block md:hidden">
              <ProfileWidget userRole={"candidate"} loading={false} profile={profile} />
            </div>

            <ApplicationsWidget />

            <SearchWidget profile={profile} />
          </div>

          {/* Desktop: Colonne droite (1/3) */}
          <div className="flex flex-col gap-3 md:gap-6 lg:col-span-1">
            {/* Profile Widget pour desktop uniquement */}
            <div className="hidden md:block">
              <ProfileWidget userRole={"candidate"} loading={false} profile={profile} />
            </div>

            <NavigationWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
