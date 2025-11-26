import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

const GoogleCallbackSchema = z.object({
  code: z.string().min(1, "Google OAuth code is required"),
});

export class GoogleCallbackDto extends createZodDto(GoogleCallbackSchema) {}
