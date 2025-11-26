import { EmployeeEmptyChatState } from "@/features/chat/components/employee/EmployeeEmptyChatState";

// app/(dashboard)/employee/chat/page.tsx
export default function EmployeeChatPage() {
  return (
    <div className="flex h-full items-center justify-center">
      <EmployeeEmptyChatState />
    </div>
  );
}
