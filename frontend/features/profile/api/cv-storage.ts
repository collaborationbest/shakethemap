// lib/api/profile/cv-storage.ts
// Gestion temporaire du fichier CV en mémoire pendant la session
// Car les File objects ne peuvent pas être sérialisés dans localStorage

let cvFileCache: File | null = null;

/**
 * Stocke le fichier CV en mémoire pour la durée de la session
 */
export function storeCvFile(file: File): void {
  cvFileCache = file;
}

/**
 * Récupère le fichier CV stocké en mémoire
 */
export function getCvFile(): File | null {
  return cvFileCache;
}

/**
 * Supprime le fichier CV de la mémoire
 */
export function clearCvFile(): void {
  cvFileCache = null;
}

/**
 * Vérifie si un fichier CV est disponible
 */
export function hasCvFile(): boolean {
  return cvFileCache !== null;
}
