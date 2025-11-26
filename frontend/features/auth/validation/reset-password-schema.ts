import { z } from "zod";

export const resetPasswordSchema = z.object({
  email: z.string({ message: "L'email est requis" }).email("L'email est invalide"),
});
