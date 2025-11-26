// dto/create-message.dto.ts

import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

// Schéma de validation
export const SendMessageSchema = z
  .object({
    content: z
      .string()
      .min(1, { message: "Le contenu ne peut pas être vide" })
      .max(2000, { message: "Le contenu ne peut pas dépasser 2000 caractères" })
      .trim(),
  })
  .strict(); // .strict() rejette les champs supplémentaires

// DTO class
export class SendMessageDto extends createZodDto(SendMessageSchema) {}
