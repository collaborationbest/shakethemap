import type { Address } from "@/features/address/types/address";

// lib/validation/schemas.ts
export interface Offer {
  id: string;
  // Étape 1 - company informations
  companyName: string;
  companyRegistrationNumber?: string;
  companyWebsite?: string;
  companyAddress: Address;
  companyLogo?: string;

  // Étape 2 - Professionnel
  contactRecruiterTitle: string;
  recruiterFirstName: string;
  recruiterLastName: string;
  recruiterPhone: string;

  // Étape 3 - Description du poste
  title: string;
  description: string;
  numberOfPositions: number;

  // Étape 4 - Conditions
  experienceRequired: number;
  missionStartType: string;
  missionStartDate?: string;
  contractType: string;
  parentalLeaveReplacement?: boolean;
  workLocation: Address;
  workTimeType: string;
  hoursPerWeek?: number;
  remarks?: string;

  // Étape 5 - Compétences
  qualifications?: string;
  certifications?: string;
  training?: string;
  vehicleRequired?: boolean;
  licenses: string[];

  // Étape 6 - Langues
  luxembourgishLevel: string;
  germanLevel: string;
  frenchLevel: string;
  englishLevel: string;
  otherLanguages?: string;

  //timestamp
  createdAt: string;
  updatedAt: string;
}
