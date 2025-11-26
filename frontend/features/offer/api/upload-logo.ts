import { apiFetch } from "@/lib/api/http";

export async function uploadLogo(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("logo", file);

  const response = await apiFetch<{ logoUrl: string }>(`/offers/upload-logo`, {
    method: "POST",
    body: formData,
  });
  return response.data.logoUrl;
}
