import { apiFetch } from "@/lib/api/http";

export interface UploadPhotoResponse {
  photoUrl: string;
}

/**
 * Upload a profile photo for the authenticated candidate
 * @param file - The image file to upload (max 5MB, image files only)
 * @returns The URL of the uploaded photo
 */
export async function uploadPhoto(file: File): Promise<string> {
  // Create FormData to send file
  const formData = new FormData();
  formData.append("photo", file);

  const { data } = await apiFetch<UploadPhotoResponse>("/candidates/photo", {
    method: "POST",
    body: formData,
  });

  return data.photoUrl;
}
