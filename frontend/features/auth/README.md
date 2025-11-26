# Architecture Hybride Client/Server - Auth Module

## Vue d'ensemble

Cette architecture permet une utilisation flexible de l'authentification à la fois côté client et côté serveur, suivant les best practices de Next.js 13+ App Router.

## Structure des fichiers

```
features/auth/
├── api/
│   ├── auth.ts              # Client-side API calls (avec apiFetch)
│   └── auth.server.ts       # Server-side API calls (avec cookies Next.js)
├── services/
│   ├── authService.ts       # Client-side service layer
│   └── authService.server.ts # Server-side service layer
├── hooks/
│   └── useAuth.tsx          # Client-side React hook (useContext)
├── actions/
│   └── auth.actions.ts      # Server Actions pour mutations
├── lib/
│   ├── types.ts             # Types partagés (AuthUser, etc.)
│   └── session.ts           # Utilitaires de session serveur
├── components/              # Composants d'UI
├── types/                   # Types spécifiques
└── validation/              # Schémas de validation
```

## Types partagés

### AuthUser
Type principal représentant un utilisateur authentifié, utilisé partout (client ET serveur) :

```typescript
type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  subRole?: string;
  profileComplete?: boolean;
  profile?: any;
};
```

## Utilisation

### 1. Dans les Server Components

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
      <h1>Welcome {user.email}</h1>
      <p>Role: {user.role}</p>
    </div>
  );
}
```

### 2. Dans les Client Components (avec hooks)

```tsx
"use client";

// app/(employee)/dashboard/settings/page.tsx
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function SettingsPage() {
  const { user, logout } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Settings for {user.email}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 3. Dans le Middleware

```typescript
// middleware.ts
import { getCurrentUser } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUser();

  if (!user && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}
```

### 4. Avec Server Actions (mutations)

```tsx
"use client";

// features/auth/components/LoginForm.tsx
import { loginAction } from "@/features/auth/actions/auth.actions";
import { useState } from "react";

export function LoginForm() {
  const [error, setError] = useState<string>();

  async function handleSubmit(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await loginAction({ email, password });

    if (!result.success) {
      setError(result.error);
    }
    // Si success, la redirection est faite automatiquement
  }

  return (
    <form action={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit">Login</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
```

### 5. Service Layer côté serveur

```tsx
// app/(employee)/profile/page.tsx
import { authServiceServer } from "@/features/auth/services/authService.server";

export default async function ProfilePage() {
  // Option 1: Get user or redirect
  const user = await authServiceServer.getUserOrRedirect("/login");

  // Option 2: Require specific role
  try {
    const user = await authServiceServer.requireRole("employee");
  } catch (error) {
    return <div>Access Denied</div>;
  }

  // Option 3: Check role conditionally
  const isRecruiter = await authServiceServer.isRecruiter();

  return <div>Profile: {user.email}</div>;
}
```

## Comparaison Client vs Server

| Aspect | Client (useAuth) | Server (getCurrentUser) |
|--------|-----------------|------------------------|
| **Où utiliser** | Client Components | Server Components, Middleware, Server Actions |
| **Import** | `@/features/auth/hooks/useAuth` | `@/features/auth/api/auth.server` |
| **Directive** | `"use client"` | Pas de directive (server par défaut) |
| **État réactif** | ✅ Oui (React Context) | ❌ Non (fetch à chaque appel) |
| **Performance** | Bon pour UI interactive | Excellent pour SSR |
| **Cookies** | Via `apiFetch` (credentials: include) | Via `next/headers` |
| **Type de retour** | `{ user, login, logout, ... }` | `AuthUser \| null` |

## Avantages de cette architecture

### ✅ Séparation des préoccupations
- **Client** : Gestion d'état réactive, UI, interactions utilisateur
- **Server** : Rendering SSR, middleware, protection de routes

### ✅ Cohérence des types
- Le type `AuthUser` est utilisé partout (client ET serveur)
- Pas de duplication, pas d'incohérence

### ✅ Performance optimisée
- Server Components : Pas de JavaScript envoyé au client
- Client Components : État réactif pour l'UI interactive
- Middleware : Validation rapide côté edge

### ✅ Sécurité améliorée
- Server Actions : Validation côté serveur
- Cookies : Gérés automatiquement par Next.js
- Middleware : Protection au niveau routing

### ✅ Developer Experience
- API claire et intuitive
- Documentation inline
- Migration progressive possible

## Migration depuis l'ancienne architecture

### Avant (100% client)
```tsx
"use client";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function Page() {
  const { user } = useAuth();
  // ...
}
```

### Après (Server Component)
```tsx
// Pas de "use client"
import { getCurrentUser } from "@/features/auth/api/auth.server";

export default async function Page() {
  const user = await getCurrentUser();
  // ...
}
```

## Best Practices

### 1. Préférer Server Components quand possible
```tsx
// ✅ GOOD - Server Component
import { getCurrentUser } from "@/features/auth/api/auth.server";

export default async function Page() {
  const user = await getCurrentUser();
  return <div>{user?.email}</div>;
}

// ❌ AVOID - Client Component pour rien
"use client";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function Page() {
  const { user } = useAuth();
  return <div>{user?.email}</div>;
}
```

### 2. Utiliser Server Actions pour les mutations
```tsx
// ✅ GOOD - Server Action
import { loginAction } from "@/features/auth/actions/auth.actions";

async function handleLogin(data: LoginRequest) {
  await loginAction(data);
}

// ❌ AVOID - API call depuis client
async function handleLogin(data: LoginRequest) {
  await fetch("/api/login", { method: "POST", body: JSON.stringify(data) });
}
```

### 3. Protéger les routes au niveau middleware
```tsx
// ✅ GOOD - Middleware
export async function middleware(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
}

// ❌ AVOID - Client-side redirect
"use client";
export default function Page() {
  const { user } = useAuth();
  if (!user) router.push("/login");
}
```

## Fonctions utilitaires

### Server-side

```typescript
// Vérifier si authentifié
const isAuth = await authServiceServer.isAuthenticated();

// Vérifier le rôle
const isEmployee = await authServiceServer.isEmployee();
const isRecruiter = await authServiceServer.isRecruiter();

// Require auth ou throw
const user = await authServiceServer.requireAuth();

// Require role ou throw
const recruiter = await authServiceServer.requireRole("pro");

// Get or redirect
const user = await authServiceServer.getUserOrRedirect("/login");
```

### Client-side

```typescript
const {
  user,                  // AuthUser | null
  login,                 // (data) => Promise<void>
  logout,                // () => Promise<void>
  registerWithEmail,     // (data) => Promise<void>
  registerWithEmailPro,  // (data) => Promise<void>
  initiateGoogleAuth,    // () => Promise<void>
} = useAuth();
```

## Troubleshooting

### Problème : "useAuth must be used within AuthProvider"
**Solution** : Assurez-vous que votre composant est wrappé dans `<AuthProvider>`

### Problème : "Cannot use useAuth in Server Component"
**Solution** : Utilisez `getCurrentUser` de `auth.server.ts` à la place

### Problème : Cookies non envoyés
**Solution** : Vérifiez que `credentials: "include"` est présent dans les appels fetch

## Performance Tips

1. **Utilisez React.cache() pour éviter les refetch**
```tsx
import { cache } from "react";
const getCachedUser = cache(getCurrentUser);
```

2. **Middleware : optimisez les routes protégées**
```typescript
// Matcher précis pour éviter les checks inutiles
export const config = {
  matcher: ["/dashboard/:path*", "/r/:path*"],
};
```

3. **Client : évitez les re-renders inutiles**
```tsx
const { user } = useAuth();
const userId = user?.id; // Extrayez seulement ce dont vous avez besoin
```

## Exemples avancés

### Composant hybride avec Suspense
```tsx
// app/dashboard/page.tsx
import { Suspense } from "react";
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { UserProfile } from "./UserProfile"; // Client Component

export default async function Page() {
  const user = await getCurrentUser();

  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <UserProfile userId={user.id} />
      </Suspense>
    </div>
  );
}
```

### Protection conditionnelle par rôle
```tsx
// components/RoleGuard.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

type Props = {
  allowedRoles: string[];
  children: React.ReactNode;
};

export async function RoleGuard({ allowedRoles, children }: Props) {
  const user = await getCurrentUser();

  if (!user || !allowedRoles.includes(user.role)) {
    redirect("/unauthorized");
  }

  return <>{children}</>;
}

// Usage
<RoleGuard allowedRoles={["pro"]}>
  <RecruiterDashboard />
</RoleGuard>
```
