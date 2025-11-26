"use client";

import { useRouter } from "next/navigation";
import MapSection from "./MapSection";

export default function MapSectionHomePage() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/map");
  };

  return (
    <MapSection
      buttonText="Voir les offres"
      onButtonClick={handleButtonClick}
      imageAlt="Carte interactive des offres d'emploi"
    />
  );
}
