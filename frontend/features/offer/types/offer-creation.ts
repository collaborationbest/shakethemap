// lib/validation/schemas.ts
export interface OfferCreation {
  // Étape 1 - company informations
  companyName: string;
  companyRegistrationNumber?: string;
  companyWebsite?: string;
  companyAddress: string;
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
  workLocation: string;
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
}
