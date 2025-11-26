// auth/schemas/login.schema.ts
import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});
