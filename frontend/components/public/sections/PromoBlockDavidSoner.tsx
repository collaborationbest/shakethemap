"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function PromoBlockDavidSoner() {
  const t = useTranslations("Homepage.PromoBlockDavidSoner");
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex animate-fade-in items-center rounded-full bg-yellow-100 px-4 py-2 font-medium text-sm text-yellow-800">
          <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-yellow-400"></span>
          Collaboration spéciale
        </div>

        <h2 className="sous-titre mb-8 text-2xl leading-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
          <span className="mb-2 block text-gray-800">{t("title_prefix")}</span>
          <a
            href="https://www.davidsoner.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transform bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-blue-900"
          >
            {t("title_link")}
          </a>
          <span className="mt-2 block text-gray-700 text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            {t("title_suffix")}
          </span>
        </h2>

        <div className="mt-12 flex justify-center">
          <Link href="/david-soner-collab">
            <Button
              style={{ backgroundColor: "#FFED00", color: "#000" }}
              className="transform rounded-xl border-2 border-yellow-300 px-10 py-6 font-bold text-lg transition-all duration-300 hover:scale-105 hover:opacity-90 hover:shadow-lg"
            >
              {t("button")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
