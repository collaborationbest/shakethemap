import { apiFetch } from "@/lib/api/http";
import type { Recruiter } from "../types/recruiter";

export async function deleteAccount(): Promise<Recruiter> {
  const { data } = await apiFetch<Recruiter>("/users/delete", {
    method: "DELETE",
  });
  return data;
}
