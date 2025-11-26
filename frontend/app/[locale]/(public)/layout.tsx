// layout.tsx
import { Header } from "@/components/layout";

export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* Header with auto-detected variant */}
      <Header />
      <div className="flex h-full overflow-hidden">
        {/* Contenu principal scrollable */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
