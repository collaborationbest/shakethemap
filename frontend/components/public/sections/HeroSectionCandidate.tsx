"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function HeroSectionCandidate() {
  const router = useRouter();
  const t = useTranslations("Homepage.HeroSectionCandidate");

  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center bg-transparent px-4 py-6 sm:px-6 sm:py-12 md:py-16 lg:px-8 lg:py-20">
      <div className="w-full max-w-7xl space-y-4 text-center sm:space-y-6 md:space-y-8">
        {/* Titre principal */}
        <h1 className="title-section">
          {t("title-main")} <br className="xs:block hidden" />
          <span className="xs:hidden"> {t("title-extra")}</span>
        </h1>

        {/* Sous-titre */}
        <p
          className="mx-auto max-w-xs px-2 text-center text-gray-700 sm:max-w-md sm:px-4 md:max-w-lg lg:max-w-4xl"
          style={{
            fontSize: "clamp(12px, 2.2vw, 20px)",
            lineHeight: "140%",
            fontWeight: 400,
          }}
        >
          {t("description")}
        </p>

        {/* Bouton d'action */}
        <div className="mx-auto flex max-w-xs justify-center px-2 sm:max-w-md md:max-w-lg">
          <Button
            onClick={() => router.push("/map")}
            variant="yellowBlack"
            className="h-12 w-full whitespace-nowrap rounded-lg px-6 font-medium text-base shadow-sm transition-shadow hover:shadow-md sm:w-auto md:h-14 md:px-8 md:text-lg"
          >
            Voir les offres
          </Button>
        </div>
      </div>
    </section>
  );
}
