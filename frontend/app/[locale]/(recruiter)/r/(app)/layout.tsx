// layout.tsx
import { Header } from "@/components/layout";
import { getCurrentUserFast } from "@/features/auth/api/auth.server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFast();

  if (user && user.role === "employee") {
    return <meta httpEquiv="refresh" content="0;url=/dashboard" />;
  }

  if (!user || user.role !== "pro") {
    return <meta httpEquiv="refresh" content="0;url=/login" />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* Header with pro variant */}
      <Header variant="pro" />
      <div className="flex h-full overflow-hidden">
        {/* Contenu principal */}
        <main className="flex-1 overflow-y-auto transition-all duration-300">{children}</main>
      </div>
    </div>
  );
}
