import { ChatInterface } from "@/features/chat/components/shared/ChatInterface";

// app/(dashboard)/employee/chat/[conversationId]/page.tsx
interface Props {
  params: { conversationId: string };
}

export default function EmployeeConversationPage({ params }: Props) {
  return <ChatInterface conversationId={params.conversationId} />;
}
