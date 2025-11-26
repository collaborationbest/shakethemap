import type { Address } from "@/features/address/types/address";

export interface Profile {
  user: any;
  id?: string;

  //--------------------------------
  // INFORMATIONS PERSONNELLES
  //--------------------------------

  phone?: string;
  birthDate?: Date;

  //--------------------------------
  // EXPÉRIENCE PROFESSIONNELLE
  //--------------------------------

  yearsOfExperience?: number;
  diploma?: string;
  skills?: string;
  cvUrl?: string; // URL du CV uploadé
  cv?: File; // Fichier CV uploadé

  //--------------------------------
  // INFORMATIONS COMPLEMENTAIRES
  //--------------------------------
  background?: string; // Parcours professionnel
  motivations?: string;
  strengths?: string; // Points forts
  expectations?: string; // Attentes du poste

  //--------------------------------
  // OTHER INFORMATION
  //--------------------------------

  firstName?: string;
  lastName?: string;
  picture?: string;
  publicDescription?: string;

  //--------------------------------
  // FILTRAGE
  //--------------------------------

  sectors?: string[];
  distanceKm?: number;
  notificationTypes?: string[];
  address?: Address | string;
}
