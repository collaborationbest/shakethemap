import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";

export const GetSuggestionSchema = z.object({
  query: z.string().min(1, "Query is required").max(500, "Query is too long"),
  context: z.string().optional(),
});

export class GetSuggestionDto extends createZodDto(GetSuggestionSchema) {}
