import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

// Schema de validation pour tester l'envoi de notification
export const TestUserNotificationSchema = z.object({
  email: z.string().email("Email invalide"),
  userName: z.string().min(1, "Le nom est requis").optional(),
});

export class TestUserNotificationDto extends createZodDto(TestUserNotificationSchema) {}
