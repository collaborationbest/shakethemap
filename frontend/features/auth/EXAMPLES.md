# Exemples d'utilisation - Architecture Hybride Auth

## Table des matières

1. [Server Components](#server-components)
2. [Client Components](#client-components)
3. [Server Actions](#server-actions)
4. [Middleware](#middleware)
5. [Guards & HOCs](#guards--hocs)
6. [Composants hybrides](#composants-hybrides)

---

## Server Components

### Exemple 1 : Page Dashboard simple

```tsx
// app/(employee)/dashboard/page.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
```

### Exemple 2 : Page avec helper requireAuth

```tsx
// app/(employee)/profile/page.tsx
import { authServiceServer } from "@/features/auth/services/authService.server";

export default async function ProfilePage() {
  // Throw error si pas authentifié
  const user = await authServiceServer.requireAuth();

  return (
    <div>
      <h1>Profile</h1>
      <p>Email: {user.email}</p>
      <p>ID: {user.id}</p>
    </div>
  );
}
```

### Exemple 3 : Page avec vérification de rôle

```tsx
// app/(recruiter)/r/dashboard/page.tsx
import { authServiceServer } from "@/features/auth/services/authService.server";
import { redirect } from "next/navigation";

export default async function RecruiterDashboardPage() {
  const user = await authServiceServer.requireRole("pro");

  return (
    <div>
      <h1>Recruiter Dashboard</h1>
      <p>Welcome, {user.email}</p>
    </div>
  );
}
```

### Exemple 4 : Page avec affichage conditionnel

```tsx
// app/home/page.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { LoginButton } from "./LoginButton"; // Client Component
import { DashboardLink } from "./DashboardLink"; // Client Component

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <div>
      <h1>Welcome to ShakeTheMap</h1>

      {user ? (
        <>
          <p>Hello, {user.email}</p>
          <DashboardLink />
        </>
      ) : (
        <>
          <p>Please login to continue</p>
          <LoginButton />
        </>
      )}
    </div>
  );
}
```

### Exemple 5 : Layout avec user info

```tsx
// app/(employee)/layout.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar"; // Client Component

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "employee") {
    redirect("/unauthorized");
  }

  return (
    <div>
      <Navbar user={user} />
      <main>{children}</main>
    </div>
  );
}
```

---

## Client Components

### Exemple 1 : Dropdown utilisateur

```tsx
// components/UserDropdown.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState } from "react";

export function UserDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)}>
        {user.email}
      </button>

      {isOpen && (
        <div className="dropdown">
          <a href="/profile">Profile</a>
          <a href="/settings">Settings</a>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}
```

### Exemple 2 : Protected Client Component

```tsx
// components/ProtectedContent.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedContent({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
}
```

### Exemple 3 : Composant avec état réactif

```tsx
// components/ChatWidget.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState, useEffect } from "react";

export function ChatWidget() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (user) {
      // Connect to chat
      // ...
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="chat-widget">
      {/* Chat UI */}
    </div>
  );
}
```

### Exemple 4 : Formulaire avec validation

```tsx
// features/auth/components/UpdateProfileForm.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState } from "react";

export function UpdateProfileForm() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.profile?.name || "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile({ name });
      alert("Profile updated!");
    } catch (error) {
      alert("Error updating profile");
    } finally {
      setLoading(false);
    }
  }

  if (!user) return null;

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
```

---

## Server Actions

### Exemple 1 : Login avec Server Action

```tsx
// features/auth/components/LoginForm.tsx
"use client";

import { loginAction } from "@/features/auth/actions/auth.actions";
import { useFormState, useFormStatus } from "react-dom";

export function LoginForm() {
  const [state, formAction] = useFormState(loginAction, { success: true });

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
      </div>

      {state?.error && (
        <div className="error">{state.error}</div>
      )}

      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Logging in..." : "Login"}
    </button>
  );
}
```

### Exemple 2 : Logout Button

```tsx
// components/LogoutButton.tsx
"use client";

import { logoutAction } from "@/features/auth/actions/auth.actions";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit">Logout</button>
    </form>
  );
}
```

### Exemple 3 : Custom Server Action

```tsx
// features/profile/actions.ts
"use server";

import { authServiceServer } from "@/features/auth/services/authService.server";
import { revalidatePath } from "next/cache";

export async function updateProfileAction(formData: FormData) {
  const user = await authServiceServer.requireAuth();

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;

  try {
    // Update profile in database
    await updateUserProfile(user.id, { name, bio });

    // Revalidate profile page
    revalidatePath("/profile");

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Update failed",
    };
  }
}

// Usage in component
"use client";

import { updateProfileAction } from "./actions";

export function ProfileForm() {
  return (
    <form action={updateProfileAction}>
      <input name="name" required />
      <textarea name="bio" />
      <button type="submit">Save</button>
    </form>
  );
}
```

---

## Middleware

### Exemple 1 : Protection simple

```tsx
// middleware.ts
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protected paths
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/r/")) {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/r/:path*"],
};
```

### Exemple 2 : Protection avec rôles

```tsx
// middleware.ts
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const user = await getCurrentUser();

  // Recruiter routes
  if (pathname.startsWith("/r/")) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (user.role !== "pro") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  // Employee routes
  if (pathname.startsWith("/dashboard")) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (user.role !== "employee") {
      return NextResponse.redirect(new URL("/r/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/r/:path*"],
};
```

### Exemple 3 : Middleware avec next-intl (votre cas actuel)

```tsx
// middleware.ts
import { getCurrentUser } from "@/features/auth/api/auth.server";
import createIntlMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./lib/i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(request: NextRequest) {
  // 1. Run i18n middleware first
  const response = intlMiddleware(request);

  if (response.headers.get("Location")) {
    return response;
  }

  const { pathname, locale } = request.nextUrl;

  // 2. Auth protection
  const protectedPaths = ["/dashboard", "/r/dashboard"];

  if (protectedPaths.includes(pathname)) {
    const user = await getCurrentUser();

    if (!user) {
      const loginPath = locale === routing.defaultLocale ? "/login" : `/${locale}/login`;
      return NextResponse.redirect(new URL(loginPath, request.url));
    }

    // Role-based redirect
    const targetDashboardPath = user.role === "pro" ? "/r/dashboard" : "/dashboard";

    if (pathname !== targetDashboardPath) {
      const redirectUrl =
        locale === routing.defaultLocale ? targetDashboardPath : `/${locale}${targetDashboardPath}`;
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
```

---

## Guards & HOCs

### Exemple 1 : RoleGuard

```tsx
// components/guards/RoleGuard.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

type Props = {
  allowedRoles: string[];
  redirectTo?: string;
  children: React.ReactNode;
};

export async function RoleGuard({
  allowedRoles,
  redirectTo = "/unauthorized",
  children,
}: Props) {
  const user = await getCurrentUser();

  if (!user || !allowedRoles.includes(user.role)) {
    redirect(redirectTo);
  }

  return <>{children}</>;
}

// Usage
import { RoleGuard } from "@/components/guards/RoleGuard";

export default function RecruiterPage() {
  return (
    <RoleGuard allowedRoles={["pro"]}>
      <h1>Recruiter Dashboard</h1>
    </RoleGuard>
  );
}
```

### Exemple 2 : withAuth HOC

```tsx
// lib/guards/withAuth.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import type { AuthUser } from "@/features/auth/lib/types";
import { redirect } from "next/navigation";

type Options = {
  requireRole?: string;
  redirectTo?: string;
};

export function withAuth<P extends object>(
  Component: React.ComponentType<P & { user: AuthUser }>,
  options: Options = {}
) {
  return async function AuthenticatedComponent(props: P) {
    const user = await getCurrentUser();

    if (!user) {
      redirect(options.redirectTo || "/login");
    }

    if (options.requireRole && user.role !== options.requireRole) {
      redirect("/unauthorized");
    }

    return <Component {...props} user={user} />;
  };
}

// Usage
const ProfilePage = withAuth(
  function ProfilePageComponent({ user }) {
    return (
      <div>
        <h1>Profile</h1>
        <p>Email: {user.email}</p>
      </div>
    );
  },
  { requireRole: "employee" }
);

export default ProfilePage;
```

### Exemple 3 : ProfileCompleteGuard

```tsx
// components/guards/ProfileCompleteGuard.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

export async function ProfileCompleteGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.profileComplete) {
    redirect("/complete-profile");
  }

  return <>{children}</>;
}

// Usage
export default function JobApplicationPage() {
  return (
    <ProfileCompleteGuard>
      <h1>Apply for Job</h1>
      {/* Application form */}
    </ProfileCompleteGuard>
  );
}
```

---

## Composants hybrides

### Exemple 1 : Page avec Server + Client

```tsx
// app/dashboard/page.tsx (Server Component)
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";
import { InteractiveSection } from "./InteractiveSection"; // Client

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Server-side data fetching
  const stats = await fetchUserStats(user.id);

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Static content */}
      <section>
        <h2>Your Stats</h2>
        <p>Applications: {stats.applications}</p>
        <p>Views: {stats.views}</p>
      </section>

      {/* Interactive content */}
      <InteractiveSection userId={user.id} />
    </div>
  );
}

// app/dashboard/InteractiveSection.tsx (Client Component)
"use client";

import { useState, useEffect } from "react";

export function InteractiveSection({ userId }: { userId: string }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Client-side fetch
    fetchRealtimeData(userId).then(setData);
  }, [userId]);

  return (
    <section>
      <h2>Real-time Updates</h2>
      {data.map((item) => (
        <div key={item.id}>{item.content}</div>
      ))}
    </section>
  );
}
```

### Exemple 2 : Layout avec Server + Client

```tsx
// app/(employee)/layout.tsx (Server Component)
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";
import { Sidebar } from "./Sidebar"; // Client
import { TopBar } from "./TopBar"; // Client

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user || user.role !== "employee") {
    redirect("/login");
  }

  return (
    <div className="layout">
      <TopBar user={user} />
      <div className="container">
        <Sidebar user={user} />
        <main>{children}</main>
      </div>
    </div>
  );
}

// app/(employee)/TopBar.tsx (Client Component)
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";

export function TopBar({ user: initialUser }) {
  const { logout } = useAuth();

  return (
    <header>
      <div>{initialUser.email}</div>
      <button onClick={logout}>Logout</button>
    </header>
  );
}
```

### Exemple 3 : Form avec Server Action + Client validation

```tsx
// components/forms/ContactForm.tsx
"use client";

import { submitContactAction } from "./actions";
import { useFormState } from "react-dom";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export function ContactForm() {
  const [state, formAction] = useFormState(submitContactAction, null);

  function handleSubmit(formData: FormData) {
    // Client-side validation
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    const result = schema.safeParse(data);

    if (!result.success) {
      alert("Validation error");
      return;
    }

    // Server Action
    formAction(formData);
  }

  return (
    <form action={handleSubmit}>
      <input name="name" required />
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
      {state?.success && <p>Message sent!</p>}
      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
```

---

## Tips & Best Practices

### 1. Éviter les re-renders inutiles

```tsx
// ❌ BAD - Re-render à chaque changement de user
const { user } = useAuth();

// ✅ GOOD - Extraire seulement ce dont vous avez besoin
const { user } = useAuth();
const userId = user?.id;
const userRole = user?.role;
```

### 2. Utiliser React.cache pour éviter les refetch

```tsx
// lib/auth/cache.ts
import { cache } from "react";
import { getCurrentUser } from "@/features/auth/api/auth.server";

export const getCachedUser = cache(getCurrentUser);

// Usage
import { getCachedUser } from "@/lib/auth/cache";

export default async function Page() {
  const user = await getCachedUser(); // Cached per request
}
```

### 3. Paralléliser les fetches

```tsx
export default async function Page() {
  // ✅ GOOD - Parallel fetches
  const [user, stats, offers] = await Promise.all([
    getCurrentUser(),
    fetchStats(),
    fetchOffers(),
  ]);

  // ❌ BAD - Sequential fetches
  // const user = await getCurrentUser();
  // const stats = await fetchStats();
  // const offers = await fetchOffers();
}
```

### 4. Utiliser Suspense boundaries

```tsx
import { Suspense } from "react";

export default async function Page() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Suspense fallback={<Skeleton />}>
        <AsyncComponent />
      </Suspense>
    </div>
  );
}

async function AsyncComponent() {
  const data = await fetchData();
  return <div>{data}</div>;
}
```

---

**Plus d'exemples nécessaires ?** Consultez le [README.md](./README.md) et [ARCHITECTURE.md](./ARCHITECTURE.md) pour une vue d'ensemble complète !
