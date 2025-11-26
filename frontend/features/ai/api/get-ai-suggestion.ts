import { apiFetch } from "@/lib/api/http";

export async function getAISuggestion(query: string, context?: string): Promise<string | null> {
  const { data } = await apiFetch<string | null>(
    `/ai/suggestions?query=${encodeURIComponent(query)}&context=${encodeURIComponent(context ?? "")}`,
  );
  if (!data) {
    throw new Error("No AI suggestion found");
  }
  return data;
}
