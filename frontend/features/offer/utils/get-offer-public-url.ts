import type { Offer } from "@/features/offer/types/offer";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { generateSlug } from "@/lib/utils/slug";

/**
 * Génère l'URL publique d'une offre
 * @example getOfferPublicUrl({ id: '123e4567-e89b-12d3-a456-426614174000', title: 'Boulanger Paris' })
 * // => '/offer/boulanger-paris-123e4567'
 */
export function getOfferPublicUrl(offer: Offer | OfferPublic): string {
  if (!offer.id) {
    return "";
  }
  const slug = generateSlug(offer.title, offer.id);
  return `/offer/${slug}`;
}
