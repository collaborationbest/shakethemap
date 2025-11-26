import { apiFetch } from "@/lib/api/http";

export async function uploadCVFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("cv", file);
  const { data } = await apiFetch<{ cvUrl: string }>("/candidates/cv", {
    method: "POST",
    body: formData,
  });
  return data.cvUrl;
}
