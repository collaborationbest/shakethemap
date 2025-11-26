import { z } from "zod";

export const completeProfileEmployeeSchema = z.object({
  sectors: z.array(z.string()),
  address: z.string(),
  distanceKm: z.number(),
  notificationTypes: z.array(z.string()),
});
