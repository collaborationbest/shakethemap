import { apiFetch } from "@/lib/api/http";
import type { Recruiter } from "../types/recruiter";

export async function getRecruiter(): Promise<Recruiter> {
  const { data } = await apiFetch<Recruiter>("/recruiters", {
    method: "GET",
  });
  return data;
}
