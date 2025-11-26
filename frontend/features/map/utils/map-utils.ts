// lib/utils/map-utils.ts
import type { Offer } from "@/features/offer/types/offer";
import type { OfferPublic } from "@/features/offer/types/offer-public";

export interface UserLocation {
  lat: number;
  lng: number;
}

type TFunc = (key: string, params?: { [key: string]: any }) => string;

// Fonction pour calculer le nombre de jours depuis la publication
export function getDaysAgo(publishedAt: string | Date, t: TFunc): string {
  const published = new Date(publishedAt);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - published.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return t("today");
  }
  if (diffDays === 1) {
    return t("one");
  }

  return t("other", { count: diffDays });
}

// Fonction pour formater le salaire
export function formatSalary(salary: any, t: TFunc): string {
  if (!salary) return t("to_negotiate");
  const currency = salary.currency || "€";
  const period = salary.period || "yearly";
  const periodLabel =
    period === "yearly"
      ? t("yearly")
      : period === "monthly"
        ? t("monthly")
        : period === "daily"
          ? t("daily")
          : "";

  if (salary.exactAmount) {
    return `${salary.exactAmount.toLocaleString()} ${currency}${periodLabel}`;
  }
  if (salary.minAmount && salary.maxAmount) {
    const min = salary.minAmount.toLocaleString();
    const max = salary.maxAmount.toLocaleString();
    return `${t("range", { min, max })} ${currency}${periodLabel}`;
  }
  if (salary.minAmount)
    return `${t("from", { amount: salary.minAmount.toLocaleString() })} ${currency}${periodLabel}`;
  if (salary.maxAmount)
    return `${t("up_to", { amount: salary.maxAmount.toLocaleString() })} ${currency}${periodLabel}`;
  return t("to_negotiate");
}

// Fonction pour formater l'adresse
export function formatAddress(address: any, t: TFunc): string {
  if (!address) return t("not_specified");
  const parts = [];
  if (address.line1) parts.push(address.line1);
  if (address.city) parts.push(address.city);
  if (address.postcode) parts.push(address.postcode);
  return parts.join(", ") || t("not_specified");
}

// Fonction pour obtenir la position géographique d'une offre
export function getOfferPosition(offer: Offer | OfferPublic): [number, number] | null {
  if (offer.workLocation?.lat && offer.workLocation?.long) {
    return [offer.workLocation.lat, offer.workLocation.long];
  }
  // Fallback: utiliser l'adresse du siège social de l'entreprise
  if (offer.companyAddress?.lat && offer.companyAddress?.long) {
    return [offer.companyAddress.lat, offer.companyAddress.long];
  }
  return null;
}

// Fonction pour mapper un secteur à un colorId (1-7)
export function getColorIdFromSector(sectors: string[] | undefined): number {
  if (!sectors || sectors.length === 0) {
    return 1; // Couleur par défaut
  }

  // Prendre le premier secteur
  const primarySector = sectors[0];

  // Mapping explicite des secteurs vers les colorIds
  const sectorColorMap: Record<string, number> = {
    food: 1, // Alimentation/Restauration → Rouge
    healthcare: 2, // Santé/Soins → Bleu
    fashion: 3, // Mode/Beauté → Rose
    construction: 4, // Construction → Gris
    mechanics: 5, // Mécanique → Orange
    multimedia: 6, // Multimédia → Bleu foncé
    maintenance: 7, // Espaces verts → Vert
    financial: 2, // Services financiers → Bleu (même que santé)
    legal: 3, // Juridique → Rose (même que mode)
    it: 6, // IT → Bleu foncé (même que multimédia)
  };

  return sectorColorMap[primarySector] ?? 1;
}

// Fonction pour calculer la distance en temps
export function getTravelTime(
  offer: Offer | OfferPublic,
  userLocation: UserLocation | null,
): string {
  if (!userLocation) return "N/A";

  const position = getOfferPosition(offer);
  if (!position) return "N/A";

  // Calcul simple basé sur la distance à vol d'oiseau
  // Formule de Haversine simplifiée pour de courtes distances
  const lat1 = userLocation.lat;
  const lon1 = userLocation.lng;
  const lat2 = position[0];
  const lon2 = position[1];

  const R = 6371; // Rayon de la Terre en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance en km

  // Estimation approximative du temps de trajet (vitesse moyenne 40 km/h en ville)
  const travelTimeMinutes = Math.round((distance / 40) * 60);

  if (travelTimeMinutes < 1) return "< 1 min";
  if (travelTimeMinutes < 60) return `${travelTimeMinutes} min`;

  const hours = Math.floor(travelTimeMinutes / 60);
  const minutes = travelTimeMinutes % 60;
  return minutes > 0 ? `${hours}h${minutes}` : `${hours}h`;
}
