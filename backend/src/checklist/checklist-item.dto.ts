export class ChecklistItemDto {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: "high" | "medium" | "low";
  category: "profile" | "verification" | "preferences";
  actionUrl?: string;
}
