"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export default function ChatProSection() {
  const router = useRouter();
  const t = useTranslations("Homepage.ChatProSection");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.5,
        rootMargin: "0px 0px -20% 0px",
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCreateOffer = () => {
    router.push("/login");
  };

  return (
    <section ref={sectionRef} className="py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Titre principal */}
          <h2 className={`title-section`}>
            <span className="sm:hidden">{t("title-small")}</span>
            <span className="hidden sm:inline">{t("title-large")}</span>
          </h2>

          {/* Texte descriptif */}
          <p className="texte-normal mx-auto mb-8 max-w-xs px-2 text-gray-700 text-sm leading-relaxed sm:max-w-2xl sm:px-4 sm:text-base md:max-w-4xl md:text-lg">
            <span className="sm:hidden">{t("desc-small")}</span>
            <span className="hidden sm:inline">{t("desc-large")}</span>
          </p>

          {/* Images */}
          <div className="relative mx-auto flex max-w-4xl justify-center">
            {/* Image principale */}
            <img
              src="/image-chat-pro.webp"
              alt={t("img-alt-main")}
              className="h-auto w-full rounded-2xl shadow-lg"
            />

            {/* Image superposée - cachée sur mobile */}
            <img
              src="/image-chat-pro-2.webp"
              alt={t("img-alt-2")}
              className={`absolute top-[15%] left-[-8%] z-10 hidden h-auto max-w-[35%] shadow-lg sm:block`}
              style={{
                transform: `translateX(30px) ${isVisible ? "translateY(-40px)" : "translateY(60px)"} `,
              }}
            />

            {/* Image pers-2 - cachée sur mobile, visible sur desktop */}
            <img
              src="/image-pers-2.webp"
              alt={t("img-alt-pers-2")}
              className={`absolute right-[-20px] z-40 hidden max-h-[200px] w-auto sm:block sm:max-h-[280px] md:max-h-[360px] lg:max-h-[400px]`}
              style={{
                transform: `rotate(-8deg) ${isVisible ? "translateY(60px)" : "translateY(160px)"} `,
              }}
            />

            {/* Image pers-3 - cachée sur mobile, visible sur desktop */}
            <img
              src="/image-pers-3.webp"
              alt={t("img-alt-pers-3")}
              className={`absolute z-30 hidden max-h-[200px] w-auto sm:block sm:max-h-[280px] md:max-h-[360px] lg:max-h-[400px]`}
              style={{
                transform: `rotate(8deg) translateX(150px)  ${isVisible ? "translateY(120px)" : "translateY(220px)"} `,
                right: "-40px",
              }}
            />
          </div>

          {/* Bouton */}
          <div className="mt-12">
            <Button
              variant="blackWhite"
              onClick={handleCreateOffer}
              className="px-6 py-3 text-sm sm:px-8 sm:text-base"
            >
              {t("button-create-account")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
