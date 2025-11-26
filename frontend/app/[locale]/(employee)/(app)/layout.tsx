// layout.tsx
import { Header } from "@/components/layout";
import { getCurrentUserFast } from "@/features/auth/api/auth.server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFast();

  if (!user || user.role !== "employee") {
    return <meta httpEquiv="refresh" content="0;url=/login" />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* Header with employee variant */}
      <Header variant="employee" />
      <div className="flex h-full overflow-hidden">
        {/* Contenu principal scrollable */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
