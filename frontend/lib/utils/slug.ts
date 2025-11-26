// lib/utils/slug.ts

export function generateSlug(title: string, id: string): string {
  // Normalise le titre pour créer un slug
  const titleSlug = title
    .toLowerCase()
    .normalize("NFD") // Décompose les caractères accentués
    .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
    .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
    .replace(/\s+/g, "-") // Remplace les espaces par des tirets
    .replace(/-+/g, "-") // Évite les tirets multiples
    .trim();

  return `${titleSlug}-${id}`;
}

export function extractIdFromSlug(slug: string): string {
  const id = slug.slice(-36);
  return id;
}

export function isValidSlug(slug: string): boolean {
  const parts = slug.split("-");
  const lastPart = parts[parts.length - 1];
  return /^[a-f0-9]{8}$/i.test(lastPart);
}
