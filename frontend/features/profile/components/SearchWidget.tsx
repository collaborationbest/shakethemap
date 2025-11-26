"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { StaticMapPreview } from "@/features/map/components/StaticMapPreview";
import type { Profile } from "@/features/profile/types/profile";

export function SearchWidget({ profile }: { profile: Profile | null }) {
  const router = useRouter();
  const t = useTranslations("ClientDashboard");

  // Récupérer les coordonnées du profil ou utiliser Paris par défaut
  let lat = 48.8566;
  let lng = 2.3522;
  if (typeof profile?.address !== "string" && profile?.address) {
    lat = Number(profile.address.lat) || 48.8566;
    lng = Number(profile.address.long) || 2.3522;
  }
  console.log("[SearchWidget] profile:", profile);
  console.log("[SearchWidget] lat:", lat);
  console.log("[SearchWidget] lng:", lng);

  // Récupérer le premier secteur du profil pour l'icône
  const sectorId = profile?.sectors?.[0];

  const handleViewOffers = () => {
    router.push(`/map?lat=${lat}&lng=${lng}`);
  };

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{
        border: "1px solid #ECECEC",
        borderRadius: "24px",
        backgroundColor: "#FFED00",
        minHeight: "180px",
        maxHeight: "440px",
        height: "100%",
      }}
    >
      <div className="flex-shrink-0 px-4 py-3 md:px-6 md:py-4">
        <div className="flex min-w-0 items-center justify-between gap-2 md:gap-4">
          <div className="truncate font-semibold text-base text-gray-900 md:text-xl">
            {t("search.title")}
          </div>
          <p className="flex-shrink-0 whitespace-nowrap font-medium text-gray-900 text-xs md:text-sm">
            {t("search.subtitle")}
          </p>
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden px-4 pb-3 md:px-6 md:pb-4">
        {/* Carte interactive basée sur les coordonnées du profil */}
        <div className="relative h-full w-full cursor-pointer overflow-hidden rounded-xl md:rounded-2xl">
          <StaticMapPreview
            lat={lat}
            lng={lng}
            zoom={11}
            width={800}
            height={400}
            className="h-full w-full"
            style={{ borderRadius: "12px" }}
            sectorId={sectorId}
            alwaysShowButton={true}
          />

          {/* Bouton central toujours visible */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              onClick={handleViewOffers}
              size="default"
              className="bg-black text-white text-xs shadow-lg hover:bg-gray-800 hover:shadow-xl md:text-sm lg:text-base"
              style={{ borderRadius: "8px" }}
            >
              {t("search.view_offers")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
