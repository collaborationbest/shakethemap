import { z } from "zod";

export const loginSchema = z.object({
  email: z.string({ message: "L'email est requis" }).email("L'email est invalide"),
  password: z
    .string({ message: "Le mot de passe est requis" })
    .min(8, "Le mot de passe doit faire au moins 8 caractères"),
});
