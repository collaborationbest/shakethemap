/**
 * Génère un slug URL-friendly à partir d'un titre
 * Utilisé pour créer des URLs SEO-friendly pour les offres
 *
 * @param title - Le titre à transformer en slug
 * @returns Le slug généré
 *
 * @example
 * generateSlug("Boulanger H/F") // returns "boulanger-h-f"
 * generateSlug("Chef de Cuisine - CDI") // returns "chef-de-cuisine-cdi"
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD") // Décompose les caractères accentués
    .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
    .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
    .replace(/\s+/g, "-") // Remplace les espaces par des tirets
    .replace(/-+/g, "-") // Évite les tirets multiples
    .trim();
}

/**
 * Génère une URL complète pour une offre avec le format: /offer/{slug}-{id}
 *
 * @param title - Le titre de l'offre
 * @param id - L'ID de l'offre
 * @returns L'URL de l'offre au format /offer/{slug}-{id}
 *
 * @example
 * generateOfferUrl("Boulanger H/F", "123") // returns "/offer/boulanger-h-f-123"
 */
export function generateOfferUrl(title: string, id: string): string {
  const slug = generateSlug(title);
  return `/offer/${slug}-${id}`;
}
