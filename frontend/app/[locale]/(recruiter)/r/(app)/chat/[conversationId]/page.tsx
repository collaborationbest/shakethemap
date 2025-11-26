import { ChatInterface } from "@/features/chat/components/shared/ChatInterface";

// app/(dashboard)/pro/chat/[conversationId]/page.tsx
interface Props {
  params: { conversationId: string };
}

export default function ProConversationPage({ params }: Props) {
  return <ChatInterface conversationId={params.conversationId} />;
}
