// Configuration de l'API
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Autres configurations API si nécessaire
export const API_TIMEOUT = 10000; // 10 secondes
export const API_VERSION = "v1";

// Configuration des cookies
export const COOKIE_CONFIG = {
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  httpOnly: false, // Pour pouvoir accéder aux cookies côté client si nécessaire
};
