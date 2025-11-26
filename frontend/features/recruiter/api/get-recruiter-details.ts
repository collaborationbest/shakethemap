import { apiFetch } from "@/lib/api/http";
import type { Recruiter } from "../types/recruiter";

export async function getRecruiterDetails(): Promise<Recruiter> {
  const { data } = await apiFetch<Recruiter>("/recruiters/details", {
    method: "GET",
  });
  return data;
}
