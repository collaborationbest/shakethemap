import { apiFetch } from "@/lib/api/http";
import { extractIdFromSlug } from "@/lib/utils/slug";
import type { Offer } from "../types/offer";

export async function getOffer(idOrSlug: string): Promise<Offer> {
  // Extrait l'ID du slug si nécessaire
  const identifier = extractIdFromSlug(idOrSlug);
  const { data } = await apiFetch<Offer>(`/offers/${identifier}`);

  return data;
}
