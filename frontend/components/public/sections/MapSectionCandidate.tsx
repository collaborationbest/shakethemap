"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import MapSection from "./MapSection";

export default function MapSectionCandidate() {
  const router = useRouter();
  const t = useTranslations("Homepage.MapSectionCandidate");

  const handleButtonClick = () => {
    router.push("/map");
  };

  return (
    <MapSection
      buttonText={t("button-text")}
      onButtonClick={handleButtonClick}
      imageAlt={t("image-alt")}
    />
  );
}
