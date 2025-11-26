"use client";

import { useRouter } from "next/navigation";
import { useMessages, useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import OctoIcon from "@/components/ui/OctoIcon";

export default function SectorsSection() {
  const router = useRouter();

  const t = useTranslations("Homepage.SectorsSection");
  const messages = useMessages();

  const handleSectorClick = (sectorId: string) => {
    router.push(`/map?sector=${sectorId}`);
  };

  return (
    <section className="py-8 lg:py-16" style={{ backgroundColor: "var(--bg-light-gray)" }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          {/* Titre principal */}
          <div className="">
            <h2
              className={`${changaOne.className} mx-auto max-w-xs px-2 pb-8 text-center sm:max-w-md md:max-w-lg lg:max-w-7xl lg:pb-16`}
              style={{
                fontWeight: 400,
                fontSize: "clamp(24px, 5vw, 64px)",
                lineHeight: "110%",
                letterSpacing: "1%",
                color: "rgba(10, 2, 29, 1)",
              }}
            >
              <span className="sm:hidden">{t("title-mobile")}</span>
              <span className="hidden sm:inline">{t("title-desktop")}</span>
            </h2>

            {/* Sous-titre */}
            <p className="texte-normal mx-8 leading-relaxed">
              <span className="sm:hidden">{t("subtitle-mobile")}</span>
              <span className="hidden sm:inline">{t("subtitle-desktop")}</span>
            </p>
          </div>

          {/* Secteurs d'activité */}
          <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
            {(() => {
              // Read sectors from i18n messages. Fallback to a small builtin list if missing.
              const sectors = messages?.CriteriaCategory?.sectors;

              return sectors.map((sector: any) => (
                <div
                  key={sector.id}
                  className="group relative w-full cursor-pointer sm:w-auto"
                  style={{
                    perspective: "1000px",
                  }}
                  onClick={() => handleSectorClick(sector.id)}
                >
                  <div
                    className="relative group-hover:rotate-y-180"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Face avant */}
                    <div
                      className="border-2 bg-white p-1.5 sm:p-2"
                      style={{
                        borderColor: `var(--job-${sector.id}-secondary)`,
                        borderRadius: "24px",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div className="flex items-center gap-2 pr-2 sm:gap-4">
                        <OctoIcon
                          primaryColor={`var(--job-${sector.id}-primary)`}
                          secondaryColor={`var(--job-${sector.id}-secondary)`}
                          size={24}
                          className="sm:h-9 sm:w-9"
                        />
                        <h3 className="texte-normal flex-1 text-left text-xs leading-tight sm:text-base">
                          {sector.title}
                        </h3>
                      </div>
                    </div>

                    {/* Face arrière */}
                    <div
                      className="absolute inset-0 border-2 bg-white p-1.5 sm:p-2"
                      style={{
                        borderColor: `var(--job-${sector.id}-secondary)`,
                        borderRadius: "24px",
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      <div className="flex h-full items-center justify-center gap-1 pr-2 sm:gap-2">
                        <span className="texte-normal text-xs leading-tight sm:text-base">
                          {t("see-offers")}
                        </span>
                        <svg
                          width="12"
                          height="12"
                          className="sm:h-4 sm:w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
