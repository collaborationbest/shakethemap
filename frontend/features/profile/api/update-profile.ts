import { apiFetch } from "@/lib/api/http";
import type { Profile } from "../types/profile";

export async function updateProfile(dto: Profile): Promise<any> {
  delete dto.cv;
  const { data } = await apiFetch<any>("/candidates", {
    method: "PATCH",
    body: JSON.stringify(dto),
  });
  return data;
}
