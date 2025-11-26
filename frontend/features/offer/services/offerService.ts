// features/chat/services/chatService.ts

import type { OfferPublic } from "@/features/offer/types/offer-public";
import { createOffer } from "../api/create-offer";
import { getAllPublicOffers } from "../api/get-all-public-offers";
import { getLastOffer } from "../api/get-last-offer";
import { getMyOffers } from "../api/get-my-offers";
import { getOffer } from "../api/get-offer";
import { getPublicOffer } from "../api/get-public-offer";
import { updateOffer } from "../api/update-offer";
import { uploadLogo } from "../api/upload-logo";
import type { Offer } from "../types/offer";
import type { OfferCreation } from "../types/offer-creation";

export const offerService = {
  // Offers

  async createOffer(offer: OfferCreation): Promise<Offer> {
    const data = await createOffer(offer);
    return data;
  },

  async getPublicOffer(id: string): Promise<OfferPublic> {
    const data = await getPublicOffer(id);
    return data;
  },

  async getAllPublicOffers(): Promise<OfferPublic[]> {
    const data = await getAllPublicOffers();
    return data;
  },

  async getOffer(id: string): Promise<Offer> {
    const data = await getOffer(id);
    return data;
  },

  async getMyOffers(): Promise<Offer[]> {
    const data = await getMyOffers();
    return data;
  },

  async updateOffer(id: string, offer: OfferCreation): Promise<Offer> {
    const data = await updateOffer(id, offer);
    return data;
  },
  async getLastOffer(): Promise<Offer> {
    const data = await getLastOffer();
    return data;
  },

  async uploadLogo(file: File): Promise<string> {
    const data = await uploadLogo(file);
    return data;
  },
};
