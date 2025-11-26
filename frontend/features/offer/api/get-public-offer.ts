import { apiFetch } from "@/lib/api/http";
import { extractIdFromSlug } from "@/lib/utils/slug";
import type { OfferPublic } from "../types/offer-public";

export async function getPublicOffer(idOrSlug: string): Promise<OfferPublic> {
  // Extrait l'ID du slug si nécessaire
  const identifier = extractIdFromSlug(idOrSlug);
  const { data } = await apiFetch<OfferPublic>(`/offers/public/${identifier}`);

  return data;
}
