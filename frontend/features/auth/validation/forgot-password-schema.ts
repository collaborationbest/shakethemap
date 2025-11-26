import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z.string({ message: "L'email est requis" }).email("L'email est invalide"),
});
