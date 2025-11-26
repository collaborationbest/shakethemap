import { apiFetch } from "@/lib/api/http";

export const updateCandidate = async (email: string, phone: string, birthDate: string) => {
  return await apiFetch<{ message: string }>("/candidates/update", {
    method: "POST",
    body: JSON.stringify({ email, phone, birthDate }),
  });
};
