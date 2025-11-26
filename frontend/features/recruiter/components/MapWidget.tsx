"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function MapWidget() {
  const t = useTranslations("RecruiterDashboard");
  const router = useRouter();

  const handleViewCandidates = () => {
    // Action pour voir les candidats à proximité
    router.push("/r/candidates");
  };

  return (
    <Card className="h-[250px] overflow-hidden md:h-[350px] lg:h-[400px]">
      <CardContent className="relative h-full p-0">
        {/* Texte en haut à gauche */}
        <div className="absolute top-1 left-4 z-10 md:left-6">
          <h3 className="font-bold text-base text-gray-900 md:text-lg">{t("search.title")}</h3>
          <p className="text-gray-700 text-xs md:text-sm">{t("search.subtitle")}</p>
        </div>

        {/* Carte de Paris */}
        <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "32px" }}>
          <img
            src="/map-paris.png"
            alt="Carte de Paris"
            className="h-full w-full object-cover"
            style={{ borderRadius: "32px" }}
          />

          {/* Filtre jaune avec trou circulaire */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at center, transparent 80px, rgba(255, 237, 0, 0.9) 100px)`,
              borderRadius: "32px",
            }}
          ></div>

          {/* Bouton central */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              variant="tertiary"
              onClick={handleViewCandidates}
              size="sm"
              className="md:h-auto md:px-6 md:py-3"
            >
              {t("search.view_candidates")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
