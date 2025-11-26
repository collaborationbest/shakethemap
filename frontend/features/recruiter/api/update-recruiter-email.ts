import { apiFetch } from "@/lib/api/http";

export const updateRecruiterEmail = async (email: string) => {
  return await apiFetch<{ message: string }>("/recruiters/email", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};
