import { apiFetch } from "@/lib/api/http";

export const updatePassword = async (currentPassword: string, newPassword: string) => {
  return await apiFetch<{ message: string }>("/auth/update-password", {
    method: "PUT",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
};
