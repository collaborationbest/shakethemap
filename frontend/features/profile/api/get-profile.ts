import { apiFetch } from "@/lib/api/http";
import type { Profile } from "../types/profile";

export async function getProfile(): Promise<Profile> {
  const { data } = await apiFetch<Profile>("/candidates", {
    method: "GET",
  });
  return data;
}
