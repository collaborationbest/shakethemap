import { apiFetch } from "@/lib/api/http";
import type { Offer } from "../types/offer";

export async function getLastOffer(): Promise<Offer> {
  const response = await apiFetch<Offer>(`/offers/last`);
  return response.data;
}
