import { createZodDto } from "@anatine/zod-nestjs";
import { z } from "zod";
export const UpdateCandidateSchema = z
  .object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
    birthDate: z.string().optional(),
    yearsOfExperience: z.number().optional(),
    diploma: z.string().optional(),
    skills: z.string().optional(),
    cvUrl: z.string().optional(),
    background: z.string().optional(),
    motivations: z.string().optional(),
    strengths: z.string().optional(),
    expectations: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    picture: z.string().optional(),
    publicDescription: z.string().optional(),
    sectors: z.array(z.string()).optional(),
    distanceKm: z.number().optional(),
    notificationTypes: z.array(z.string()).optional(),
    address: z.string().optional(),
  })
  .strict();

export class UpdateCandidateDto extends createZodDto(UpdateCandidateSchema) {}
