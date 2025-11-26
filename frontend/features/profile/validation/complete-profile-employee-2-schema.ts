import { z } from "zod";

export const completeProfileEmployee2Schema = z.object({
  // Étape 1 - Informations personnelles
  phone: z
    .string({ required_error: "Le numéro de téléphone est obligatoire" })
    .min(1, "Le numéro de téléphone est obligatoire")
    .regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, "Le numéro de téléphone est invalide"),
  birthDate: z
    .string({ required_error: "La date de naissance est obligatoire" })
    .refine((value) => {
      if (!value) return false;
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 16 && age <= 100;
    }, "L'âge doit être compris entre 16 et 100 ans"),
  // Étape 2 - Expérience professionnelle
  yearsOfExperience: z
    .number({ required_error: "L'expérience est obligatoire" })
    .min(0, "L'expérience doit être comprise entre 0 et 60 ans")
    .max(60, "L'expérience doit être comprise entre 0 et 60 ans"),
  diploma: z
    .string({ required_error: "Le diplôme est obligatoire" })
    .min(2, "Le diplôme doit contenir au moins 2 caractères"),
  skills: z
    .string({ required_error: "Les compétences sont obligatoires" })
    .min(10, "Les compétences doivent contenir au moins 10 caractères")
    .max(500, "Les compétences ne doivent pas dépasser 500 caractères"),
  cvUrl: z.string().nullable().optional(),
  // Step 3 fields (optional with max lengths)
  background: z.string().max(1000, "Le parcours ne doit pas dépasser 1000 caractères").optional(),
  motivations: z
    .string()
    .max(500, "Les motivations ne doivent pas dépasser 500 caractères")
    .optional(),
  strengths: z
    .string()
    .max(500, "Les points forts ne doivent pas dépasser 500 caractères")
    .optional(),
  expectations: z
    .string()
    .max(500, "Les attentes ne doivent pas dépasser 500 caractères")
    .optional(),
});
