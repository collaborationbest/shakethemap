"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function SecondCTA() {
  const t = useTranslations("Homepage.SecondCTA");

  const handleScroll = (_userType: "employee" | "employer") => {
    // Scroll to top where the hero section form is
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden px-4 py-24 md:py-36">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 opacity-90"></div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

      {/* Floating Shapes */}
      <div className="absolute top-10 left-10 h-72 w-72 animate-pulse rounded-full bg-white opacity-20 mix-blend-overlay blur-3xl filter"></div>
      <div className="animation-delay-1000 absolute right-10 bottom-10 h-72 w-72 animate-pulse rounded-full bg-white opacity-20 mix-blend-overlay blur-3xl filter"></div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-24 w-24 transform items-center justify-center rounded-3xl bg-white text-5xl shadow-2xl transition-all duration-300 hover:rotate-12 hover:scale-110">
            🎉
          </div>
        </div>

        {/* Title */}
        <h2
          className="titre mb-8 text-white leading-tight drop-shadow-lg"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: "110%",
          }}
        >
          {t("title")}
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mb-12 max-w-2xl text-white/90 text-xl drop-shadow md:text-2xl">
          {t("subtitle")}
        </p>

        {/* Buttons */}
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Button
            onClick={() => handleScroll("employee")}
            className="group w-full transform transition-all duration-300 hover:scale-110 sm:w-auto"
          >
            <div className="rounded-2xl bg-white p-1 shadow-2xl">
              <div className="rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-10 py-6">
                <div className="flex items-center gap-3 text-gray-900">
                  <span className="text-3xl transition-transform duration-300 group-hover:scale-125">
                    👤
                  </span>
                  <span className="font-bold text-xl">{t("button_candidate")}</span>
                  <svg
                    className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => handleScroll("employer")}
            className="group w-full transform transition-all duration-300 hover:scale-110 sm:w-auto"
          >
            <div className="rounded-2xl bg-white p-1 shadow-2xl">
              <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-6">
                <div className="flex items-center gap-3 text-white">
                  <span className="text-3xl transition-transform duration-300 group-hover:scale-125">
                    🏢
                  </span>
                  <span className="font-bold text-xl">{t("button_employer")}</span>
                  <svg
                    className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </Button>
        </div>

        {/* Additional Text */}
        <p className="mt-8 text-sm text-white/80">✨ {t("free_registration")}</p>
      </div>

      <style jsx>{`
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
