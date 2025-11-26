import { ProEmptyChatState } from "@/features/chat/components/pro/ProEmptyChatState";

// app/(dashboard)/employee/chat/page.tsx
export default function EmployeeChatPage() {
  return (
    <div className="flex h-full items-center justify-center">
      <ProEmptyChatState />
    </div>
  );
}
