"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { changaOne } from "@/app/[locale]/font";
import { Button } from "@/components/ui/button";

export default function ChatSection() {
  const [_scrollOffset, setScrollOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const t = useTranslations("Homepage.ChatSection");

  const handleSignUp = () => {
    // Set registration source to "landing" and redirect to registration
    sessionStorage.setItem("registrationSource", "landing");
    window.location.href = "/register";
  };

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionTop = rect.top;
    const sectionHeight = rect.height;

    // Calculate scroll progress - animation runs throughout the entire section visibility
    if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
      // Calculate how much of the section has been scrolled through
      const sectionScrolled = Math.max(0, windowHeight - sectionTop);

      // Progress from 0 to 1 as we scroll through the entire section
      const scrollProgress = Math.max(0, Math.min(1, sectionScrolled / sectionHeight));
      const maxOffset = 600; // Maximum translation in pixels
      setScrollOffset(scrollProgress * maxOffset);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Calculate initial position

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <section ref={sectionRef} className="py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          {/* Titre principal */}
          <h2
            className={`${changaOne.className} mx-auto mb-8 max-w-xs px-2 text-center sm:max-w-md md:max-w-lg lg:max-w-7xl`}
            style={{
              fontWeight: 400,
              fontSize: "clamp(24px, 5vw, 64px)",
              lineHeight: "110%",
              letterSpacing: "1%",
              color: "rgba(10, 2, 29, 1)",
            }}
          >
            <span>{t("title")}</span>
          </h2>

          {/* Texte descriptif */}
          <p className="mx-auto mb-8 max-w-xs px-4 text-gray-700 text-sm leading-relaxed sm:max-w-2xl sm:px-6 sm:text-base md:max-w-7xl md:text-lg">
            <span className="sm:hidden">{t("description-mobile")}</span>
            <span className="hidden sm:inline">{t("description-desktop")}</span>
          </p>

          {/* Bouton */}
          <div className="mb-12">
            <Button variant="blackWhite" onClick={handleSignUp}>
              {t("button-signup")}
            </Button>
          </div>

          {/* Image */}
          <div className="relative flex justify-center">
            <Image
              src="/image-chat.webp"
              alt={t("image-alt")}
              width={800}
              height={600}
              className="h-auto max-w-[70%] rounded-2xl"
            />

            {/* Images superposées sur la droite - cachées sur mobile */}
            <Image
              src="/image-chat-alert-1.webp"
              alt={t("alert-1-alt")}
              width={200}
              height={150}
              className="absolute right-[100px] bottom-[50px] z-10 hidden w-[20%] sm:block"
              // style={{
              //   transform: `translateY(-${scrollOffset}px) rotate(-8deg)`
              // }}
            />
            <Image
              src="/image-chat-alert-2.webp"
              alt={t("alert-2-alt")}
              width={200}
              height={150}
              className="absolute right-[80px] bottom-[-10px] z-10 hidden w-[20%] sm:block"
              // style={{
              //   transform: `translateY(-${scrollOffset * 0.7}px) rotate(5deg)`
              // }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
