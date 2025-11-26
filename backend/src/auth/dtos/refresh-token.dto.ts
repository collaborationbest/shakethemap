import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

const RefreshTokenSchema = z.object({
  refresh_token: z.string().min(1, "Refresh token is required"),
});

export class RefreshTokenDto extends createZodDto(RefreshTokenSchema) {}
