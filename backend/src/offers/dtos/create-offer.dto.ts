import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

// lib/validation/schemas.ts
export const createOfferSchema = z.object({
  // ------------------------------------------------ //
  // ------------- Company informations ------------- //
  // ------------------------------------------------ //
  companyName: z
    .string()
    .min(2, "Le nom de l'entreprise doit faire au moins 2 caractères")
    .max(50, "Le nom de l'entreprise ne peut pas dépasser 50 caractères"),

  companyRegistrationNumber: z
    .string()
    .min(2, "Le numéro d'enregistrement doit faire au moins 2 caractères")
    .max(50, "Le numéro d'enregistrement ne peut pas dépasser 50 caractères")
    .optional(),

  companyWebsite: z.string().url("L'URL du site web est invalide").optional(),

  companyAddress: z
    .string()
    .min(2, "L'adresse doit faire au moins 2 caractères")
    .max(100, "L'adresse ne peut pas dépasser 100 caractères"),

  companyLogo: z.string().optional(),

  // ------------------------------------------------ //
  // -------------- Recruiter informations ---------- //
  // ------------------------------------------------ //
  contactRecruiterTitle: z
    .string()
    .min(2, "Le titre doit faire au moins 2 caractères")
    .max(50, "Le titre ne peut pas dépasser 50 caractères"),

  recruiterFirstName: z
    .string()
    .min(2, "Le prénom doit faire au moins 2 caractères")
    .max(50, "Le prénom ne peut pas dépasser 50 caractères"),

  recruiterLastName: z
    .string()
    .min(2, "Le nom doit faire au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères"),

  recruiterPhone: z
    .string()
    .min(8, "Le numéro de téléphone doit faire au moins 8 caractères")
    .max(20, "Le numéro de téléphone ne peut pas dépasser 20 caractères"),

  // ------------------------------------------------ //
  // --------------- Job description ---------------- //
  // ------------------------------------------------ //
  title: z
    .string()
    .min(2, "Le titre doit faire au moins 2 caractères")
    .max(50, "Le titre ne peut pas dépasser 50 caractères"),

  description: z
    .string()
    .min(8, "La description doit faire au moins 8 caractères")
    .max(500, "La description ne peut pas dépasser 500 caractères"),

  numberOfPositions: z
    .number()
    .min(1, "Le nombre de postes doit être au moins 1")
    .max(50, "Le nombre de postes ne peut pas dépasser 50")
    .default(1),
  sectors: z.array(z.string()).optional(),

  // ------------------------------------------------ //
  // -------------------- Conditions ---------------- //
  // ------------------------------------------------ //
  experienceRequired: z
    .number()
    .min(0, "L'expérience requise doit être au moins 0")
    .max(60, "L'expérience requise ne peut pas dépasser 60"),

  missionStartType: z
    .string()
    .min(2, "Le type de mission doit faire au moins 2 caractères")
    .max(50, "Le type de mission ne peut pas dépasser 50 caractères"),

  missionStartDate: z.string().optional(),

  contractType: z
    .string()
    .min(2, "Le type de contrat doit faire au moins 2 caractères")
    .max(50, "Le type de contrat ne peut pas dépasser 50 caractères"),

  parentalLeaveReplacement: z.boolean().default(false),

  workLocation: z.string(),

  workTimeType: z
    .string()
    .min(2, "Le type de temps de travail doit faire au moins 2 caractères")
    .max(50, "Le type de temps de travail ne peut pas dépasser 50 caractères"),

  hoursPerWeek: z
    .number()
    .min(1, "Le nombre d'heures par semaine doit être au moins 1")
    .max(48, "Le nombre d'heures par semaine ne peut pas dépasser 48")
    .optional(),

  remarks: z.string().optional(),

  // ------------------------------------------------ //
  // -------------------- Skills -------------------- //
  // ------------------------------------------------ //
  qualifications: z.string().optional(),

  certifications: z.string().optional(),

  training: z.string().optional(),

  licenses: z
    .union([
      z.array(z.string()),
      z
        .string()
        .transform((val) => [val]), // Transforme string en tableau
    ])
    .optional(),

  vehicleRequired: z.boolean().default(false),

  // ------------------------------------------------ //
  // -------------------- Languages ----------------- //
  // ------------------------------------------------ //
  luxembourgishLevel: z
    .string()
    .min(1, "Le niveau de luxembourgeois doit faire au moins 1 caractère")
    .max(50, "Le niveau de luxembourgeois ne peut pas dépasser 50 caractères"),

  germanLevel: z
    .string()
    .min(1, "Le niveau d'allemand doit faire au moins 1 caractère")
    .max(50, "Le niveau d'allemand ne peut pas dépasser 50 caractères"),

  frenchLevel: z
    .string()
    .min(1, "Le niveau de français doit faire au moins 1 caractère")
    .max(50, "Le niveau de français ne peut pas dépasser 50 caractères"),

  englishLevel: z
    .string()
    .min(1, "Le niveau d'anglais doit faire au moins 1 caractère")
    .max(50, "Le niveau d'anglais ne peut pas dépasser 50 caractères"),

  otherLanguages: z.string().optional(),
});

export class CreateOfferDto extends createZodDto(createOfferSchema) {}
