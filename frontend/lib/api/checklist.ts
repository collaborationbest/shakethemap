import { apiFetch } from "./http";

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: "high" | "medium" | "low";
  category: "profile" | "verification" | "preferences";
  actionUrl?: string;
}

export async function getEmployeeChecklist(): Promise<ChecklistItem[]> {
  const { data } = await apiFetch<ChecklistItem[]>("/checklist/employee");

  return data;
}
