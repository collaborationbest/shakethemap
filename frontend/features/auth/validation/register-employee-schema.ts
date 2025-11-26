import { z } from "zod";

export const registerEmployeeSchema = z
  .object({
    firstName: z
      .string({ message: "Le prénom est requis" })
      .min(1, "Le prénom est requis")
      .max(15, "Le prénom ne doit pas dépasser 15 caractères"),
    lastName: z
      .string({ message: "Le nom est requis" })
      .min(1, "Le nom est requis")
      .max(15, "Le nom ne doit pas dépasser 15 caractères"),
    email: z.string({ message: "L'email est requis" }).email("L'email est invalide"),
    password: z
      .string({ message: "Le mot de passe est requis" })
      .min(8, "Le mot de passe doit faire au moins 8 caractères"),
    confirmPassword: z
      .string({ message: "La confirmation du mot de passe est requise" })
      .min(1, "La confirmation du mot de passe est requise"),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: "Vous devez accepter les conditions d'utilisation" }),
    }),
    role: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Les mots de passe ne correspondent pas",
  });
