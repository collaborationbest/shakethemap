import { apiFetch } from "@/lib/api/http";
import type { PublicProfile } from "../types/public-profile";

export async function getPublicProfile(candidateId: string): Promise<PublicProfile> {
  const { data } = await apiFetch<PublicProfile>(`/candidates/public/${candidateId}`, {
    method: "GET",
  });
  return data;
}
