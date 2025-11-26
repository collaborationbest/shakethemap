import { apiFetch } from "@/lib/api/http";
import type { PublicProfile } from "../types/public-profile";

export async function getCandidatesNearMe(): Promise<PublicProfile[]> {
  const { data } = await apiFetch<PublicProfile[]>("/candidates/public/near-me", {
    method: "GET",
  });
  return data;
}
