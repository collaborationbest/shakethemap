"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function PromoBlockDavidSonerPreLaunch() {
  const t = useTranslations("Homepage.PromoBlockDavidSoner");

  return (
    <section className="relative overflow-hidden px-4 py-20 md:py-32">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 opacity-10"></div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 h-64 w-64 animate-pulse rounded-full bg-purple-400 opacity-20 mix-blend-multiply blur-3xl filter"></div>
      <div className="animation-delay-2000 absolute bottom-10 left-10 h-64 w-64 animate-pulse rounded-full bg-pink-400 opacity-20 mix-blend-multiply blur-3xl filter"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left Column - Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 font-bold text-sm text-white shadow-lg">
              <span className="mr-3 h-3 w-3 animate-pulse rounded-full bg-white"></span>🎨{" "}
              {t("badge")}
            </div>

            {/* Title */}
            <h2
              className="sous-titre bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent leading-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 700,
                lineHeight: "110%",
              }}
            >
              {t("pre_launch_title")}
            </h2>

            {/* Description */}
            <div
              className="texte-normal text-gray-700"
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                lineHeight: "160%",
              }}
            >
              <p>{t("pre_launch_description")}</p>
            </div>

            {/* David Soner Link */}
            <a
              href="https://www.davidsoner.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex transform items-center gap-3 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-800"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              <span>{t("link_discover")}</span>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          {/* Right Column - Visual Card */}
          <div className="relative">
            <div className="transform rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 p-1 shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="space-y-6 rounded-3xl bg-white p-8">
                <div className="space-y-4 text-center">
                  <div className="text-6xl">🎨</div>
                  <h3 className="font-bold text-2xl text-gray-900">David Soner x ShakeTheMap</h3>
                  <p className="text-gray-600 leading-relaxed">{t("card_subtitle")}</p>
                </div>

                <Link href="/david-soner-collab" target="_blank" rel="noopener noreferrer">
                  <Button
                    className="w-full transform rounded-xl py-4 font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: "#FFED00",
                      color: "#000",
                      border: "3px solid #FFD700",
                    }}
                  >
                    🎁 {t("button")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}
