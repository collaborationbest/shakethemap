import { apiFetch } from "@/lib/api/http";
import type { Offer } from "../types/offer";

export async function getMyOffers(): Promise<Offer[]> {
  const { data } = await apiFetch<Offer[]>("/offers");

  return data;
}
