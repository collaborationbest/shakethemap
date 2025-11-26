import { apiFetch } from "../../../lib/api/http";

export async function isComplete(): Promise<boolean> {
  const result = await apiFetch<boolean>("/candidates/is-complete", {
    method: "GET",
  });

  return result.data;
}
