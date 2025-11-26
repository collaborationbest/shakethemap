import { apiFetch } from "@/lib/api/http";
import type { Offer } from "../types/offer";
import type { OfferCreation } from "../types/offer-creation";

export async function updateOffer(id: string, offer: OfferCreation): Promise<Offer> {
  const { data } = await apiFetch<Offer>(`/offers/${id}`, {
    method: "PATCH",
    body: JSON.stringify(offer),
  });
  return data;
}
