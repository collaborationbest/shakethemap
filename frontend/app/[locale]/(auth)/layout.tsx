// layout.tsx
export const dynamic = "force-dynamic";

import { getCurrentUserFast } from "@/features/auth/api/auth.server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFast();

  if (user && user.role === "employee") {
    return <meta httpEquiv="refresh" content="0;url=/dashboard" />;
  }

  if (user && user.role === "pro") {
    return <meta httpEquiv="refresh" content="0;url=/r/dashboard" />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header for not-connected users */}
      <div className="flex h-full">
        {/* Contenu principal scrollable */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
