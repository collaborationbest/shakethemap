import { apiFetch } from "@/lib/api/http";
import type { Application } from "../types/application";

export async function getMyApplications(): Promise<Application[]> {
  const { data } = await apiFetch<Application[]>("/applications");

  return data;
}
