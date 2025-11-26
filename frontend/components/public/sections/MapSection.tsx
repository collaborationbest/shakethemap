"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button as CustomButton } from "@/components/ui/button";

interface MapSectionProps {
  buttonText: string;
  onButtonClick?: () => void;
  imageAlt?: string;
  className?: string;
}

export default function MapSection({
  buttonText,
  onButtonClick,
  imageAlt = "Carte interactive des offres d'emploi",
  className = "",
}: MapSectionProps) {
  const t = useTranslations("Homepage.MapSectionCandidate");
  const [_scale, setScale] = useState(0.6);
  const [metierOpacity, setMetierOpacity] = useState(0);
  const [_jobImagesOpacity, setJobImagesOpacity] = useState(Array(7).fill(0));
  const sectionRef = useRef<HTMLElement>(null);
  const animationRef = useRef<number>();
  const hasReachedMaxScale = useRef(false);
  // 981 x 565
  const calculateScale = useCallback(() => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionTop = rect.top;
    const sectionHeight = rect.height;
    const sectionCenter = sectionTop + sectionHeight / 2;

    const minScale = 0.6;
    const maxScale = 1.0;

    // Calculate progress from section appearing to center reaching viewport center
    const distanceToCenter = sectionCenter - windowHeight / 2;
    const maxDistance = sectionHeight / 2 + windowHeight / 2;
    const linearProgress = Math.max(0, Math.min(1, 1 - distanceToCenter / maxDistance));

    // Apply easing function for non-linear animation (ease-out cubic)
    const easedProgress = 1 - (1 - linearProgress) ** 3;

    const newScale = minScale + (maxScale - minScale) * easedProgress;

    // Check if we've reached the maximum scale at some point
    if (sectionCenter <= windowHeight / 2) {
      hasReachedMaxScale.current = true;
    }

    // If max scale has been reached and we're scrolling past the center, maintain max scale
    // Otherwise, allow normal scaling behavior (including descaling when scrolling back up)
    if (hasReachedMaxScale.current && sectionCenter <= windowHeight / 2) {
      setScale(maxScale);
    } else {
      setScale(newScale);
    }

    // Calculate opacity for metier image - appears when scale reaches 0.9 and above
    const metierStartScale = 0.9;
    if (newScale >= metierStartScale) {
      const opacityProgress = Math.min(
        1,
        (newScale - metierStartScale) / (maxScale - metierStartScale),
      );
      setMetierOpacity(opacityProgress);
    } else if (hasReachedMaxScale.current && sectionCenter <= windowHeight / 2) {
      setMetierOpacity(1);
    } else {
      setMetierOpacity(0);
    }

    // Calculate opacity for job images based on scroll position
    const _scrollY = window.scrollY;
    const viewportHeight = windowHeight;
    const newJobOpacities = Array(7).fill(0);

    // Show job images only when section is visible and scaled
    if (metierOpacity > 0) {
      // Define fixed positions for job images (right side of screen)
      const baseTop = viewportHeight * 0.1; // Start at 10% from top
      const spacing = viewportHeight * 0.12; // 12% spacing between images

      for (let i = 0; i < 7; i++) {
        const imageTop = baseTop + i * spacing;
        const imageBottom = imageTop + 60; // Approximate image height

        // Check if image position is within viewport
        if (imageTop < viewportHeight && imageBottom > 0) {
          // Calculate opacity based on position within viewport
          const centerY = imageTop + 30; // Center of image
          const distanceFromCenter = Math.abs(centerY - viewportHeight / 2);
          const maxDistance = viewportHeight / 2;
          const opacity = Math.max(0, 1 - distanceFromCenter / maxDistance);
          newJobOpacities[i] = opacity;
        }
      }
    }

    setJobImagesOpacity(newJobOpacities);
  }, []);

  const handleScroll = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    animationRef.current = requestAnimationFrame(() => {
      calculateScale();
    });
  }, [calculateScale]);

  useEffect(() => {
    // Calculate initial scale
    calculateScale();

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [handleScroll, calculateScale]);

  return (
    <section
      ref={sectionRef}
      className={`py-8 lg:py-16 ${className}`}
      style={{ backgroundColor: "transparent" }}
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Titre mobile uniquement - au-dessus de la carte */}
        <div className="mb-8 text-center sm:hidden">
          <h2 className="title-section text-2xl">{t("title-mobile")}</h2>
        </div>

        <div className="relative flex items-center justify-center">
          {/* Container that groups both images together for unified scaling */}
          <div className="relative w-[70%]">
            {/* Second overlapping image - positioned relative to the group - hidden on mobile */}
            <div className="absolute top-4 left-[-8%] z-10 hidden w-[25%] overflow-hidden rounded-[16px] sm:top-6 sm:left-[-12%] sm:block sm:w-[28%] sm:rounded-[20px] md:top-8 md:left-[-15%] md:w-[32%] md:rounded-[24px] lg:left-[-150px] lg:w-[40%]">
              <img
                src="/image-map-offers.png"
                alt={t("image-alt")}
                className="h-auto rounded-[16px] sm:rounded-[20px] md:rounded-[24px]"
              />
            </div>

            {/* Job images with calculated positions - hidden on mobile */}
            <div className="hidden sm:block">
              {(() => {
                const baseTop = -40; // Position de base en px
                const spacing = 80; // Espacement entre les images en px
                const jobImages = [
                  { src: "/image-job-1.png", alt: "Job 1" },
                  { src: "/image-job-2.png", alt: "Job 2" },
                  { src: "/image-job-33.png", alt: "Job 3" },
                ];

                return jobImages.map((job, index) => (
                  <div
                    key={index}
                    className="absolute right-[-200px] z-10 overflow-hidden rounded-[24px]"
                    style={{
                      top: `${baseTop + spacing * index}px`,
                      opacity: 1,
                      transform: "scale(0.7)",
                      transformOrigin: "center",
                    }}
                  >
                    <img src={job.src} alt={job.alt} className="h-auto w-[70%] rounded-[24px]" />
                  </div>
                ));
              })()}
            </div>

            {/* Main image */}
            <div className="relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.1)]">
              <img
                src="/image-map-clean.png"
                alt={imageAlt || t("image-alt")}
                className="h-auto w-full rounded-[0px] bg-black sm:hidden"
              />
              <img
                src="/image-map-clean.png"
                alt={imageAlt || t("image-alt")}
                className="hidden h-auto w-full rounded-[32px] bg-black drop-shadow-xl sm:block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section description et bouton */}
      <div className="pt-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="texte-normal mb-8 leading-relaxed">
            <span className="sm:hidden">{t("description-mobile")}</span>
            <span className="hidden sm:inline">{t("description-desktop")}</span>
          </p>
          <CustomButton variant="default" onClick={onButtonClick}>
            {buttonText || t("button-map")}
          </CustomButton>
        </div>
      </div>
    </section>
  );
}
