import { apiFetch } from "@/lib/api/http";
import type { OfferPublic } from "../types/offer-public";

export async function getAllPublicOffers(): Promise<OfferPublic[]> {
  const { data } = await apiFetch<OfferPublic[]>(`/offers/public/`);
  return data;
}
