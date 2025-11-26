import { apiFetch } from "@/lib/api/http";
import type { Application } from "../types/application";
import type { CreateApplication } from "../types/create-application";

// Créer une nouvelle candidature
export async function createApplication(applicationData: CreateApplication): Promise<Application> {
  const { data } = await apiFetch<Application>("/applications", {
    method: "POST",
    body: JSON.stringify(applicationData),
  });

  return data;
}
