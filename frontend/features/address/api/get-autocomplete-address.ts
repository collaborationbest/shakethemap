import { apiFetch } from "@/lib/api/http";

export async function getAutocompleteAddress(query: string): Promise<string | null> {
  const { data } = await apiFetch<string | null>(
    `/addresses/autocomplete?query=${encodeURIComponent(query)}`,
  );
  if (!data) {
    throw new Error("No autocomplete address found");
  }
  return data;
}
