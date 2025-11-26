"use client";

import { useRouter } from "next/navigation";
import MapSection from "./MapSection";

export default function MapSectionPro() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/r/candidates");
  };

  return (
    <MapSection
      buttonText="Voir les candidats à côté de chez moi"
      onButtonClick={handleButtonClick}
      imageAlt="Carte interactive pour voir les candidats"
    />
  );
}
