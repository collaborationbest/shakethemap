import { apiFetch } from "@/lib/api/http";
import type { Application } from "../types/application";

export async function cancelApplication(
  applicationId: string,
  offerId: string,
  message: string,
): Promise<Application> {
  const { data } = await apiFetch<Application>(`/applications/cancel`, {
    method: "POST",
    body: JSON.stringify({ applicationId, offerId, message }),
  });

  return data;
}
