# Quick Start - Architecture Hybride Auth

## 🚀 Démarrage rapide

Vous voulez utiliser l'architecture hybride client/serveur ? Voici un guide ultra-rapide !

## 📁 Fichiers créés

Voici tous les fichiers de la nouvelle architecture :

```
frontend/features/auth/
├── lib/
│   ├── types.ts              ✅ Types partagés (AuthUser, etc.)
│   ├── session.ts            ✅ Utilitaires de session serveur
│   └── index.ts              ✅ Barrel export
├── api/
│   ├── auth.ts               ✅ Existant - Client API
│   └── auth.server.ts        ✅ NOUVEAU - Server API
├── services/
│   ├── authService.ts        ✅ Existant - Client Service
│   └── authService.server.ts ✅ NOUVEAU - Server Service
├── actions/
│   └── auth.actions.ts       ✅ NOUVEAU - Server Actions
├── hooks/
│   └── useAuth.tsx           ✅ Existant - Client Hook
├── index.ts                  ✅ NOUVEAU - Main exports
├── README.md                 ✅ NOUVEAU - Documentation complète
├── ARCHITECTURE.md           ✅ NOUVEAU - Diagrammes et flux
├── MIGRATION_GUIDE.md        ✅ NOUVEAU - Guide de migration
├── EXAMPLES.md               ✅ NOUVEAU - Exemples de code
└── QUICK_START.md            📖 Vous êtes ici !
```

## 🎯 Import Quick Reference

### Pour Server Components

```tsx
// Get current user
import { getCurrentUser } from "@/features/auth/api/auth.server";

// Service avec helpers
import { authServiceServer } from "@/features/auth/services/authService.server";

// Types
import type { AuthUser } from "@/features/auth/lib/types";
```

### Pour Client Components

```tsx
// Hook principal
import { useAuth } from "@/features/auth/hooks/useAuth";

// Types
import type { AuthUser } from "@/features/auth/lib/types";
```

### Pour Server Actions

```tsx
// Actions pré-faites
import {
  loginAction,
  logoutAction,
  registerEmployeeAction,
  registerProAction,
} from "@/features/auth/actions/auth.actions";
```

### Pour Middleware

```tsx
// Same as Server Components
import { getCurrentUser } from "@/features/auth/api/auth.server";
```

## ⚡ Cas d'usage les plus courants

### 1. Afficher l'utilisateur dans une page

```tsx
// app/dashboard/page.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  return <div>Hello {user.email}</div>;
}
```

### 2. Bouton logout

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

### 3. Protéger une route (Middleware)

```tsx
// middleware.ts
import { getCurrentUser } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    const user = await getCurrentUser();
    if (!user) return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
```

### 4. Composant client interactif

```tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";

export function UserMenu() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div>
      <p>{user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 5. Vérifier le rôle

```tsx
// Server Component
import { authServiceServer } from "@/features/auth/services/authService.server";

export default async function RecruiterPage() {
  const user = await authServiceServer.requireRole("pro");

  return <div>Recruiter: {user.email}</div>;
}
```

## 🔄 Migration depuis l'ancienne API

### Ancienne fonction `getCurrentUserInServer()`

```tsx
// ❌ Ancienne API (toujours fonctionnelle mais deprecated)
import { getCurrentUserInServer } from "@/lib/auth/server";
const user = await getCurrentUserInServer();
// Type: { id: string; role: string } | null

// ✅ Nouvelle API (recommandée)
import { getCurrentUser } from "@/features/auth/api/auth.server";
const user = await getCurrentUser();
// Type: AuthUser | null (plus complet)
```

**Note :** L'ancienne fonction fonctionne toujours (rétro-compatible) mais utilisez la nouvelle !

## 📚 Où trouver plus d'infos ?

| Document | Contenu |
|----------|---------|
| [README.md](./README.md) | Documentation complète et best practices |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Diagrammes et flux de données détaillés |
| [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) | Guide pas à pas pour migrer votre code |
| [EXAMPLES.md](./EXAMPLES.md) | Exemples de code copiables-collables |

## 🎓 Concepts clés à retenir

### 1. Server vs Client

| Aspect | Server Component | Client Component |
|--------|-----------------|------------------|
| Import | `@/features/auth/api/auth.server` | `@/features/auth/hooks/useAuth` |
| Fonction | `getCurrentUser()` | `useAuth()` |
| Directive | Aucune (default) | `"use client"` |
| Quand | Affichage, SSR, SEO | Interactivité, état réactif |

### 2. Type AuthUser

Un seul type pour tout :

```tsx
type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  subRole?: string;
  profileComplete?: boolean;
  profile?: any;
};
```

### 3. Fonctions utiles

**Server-side :**
```tsx
await getCurrentUser()              // AuthUser | null
await authServiceServer.isAuthenticated()  // boolean
await authServiceServer.requireAuth()      // AuthUser ou throw
await authServiceServer.requireRole("pro") // AuthUser ou throw
```

**Client-side :**
```tsx
const { user, login, logout } = useAuth()
```

## 🛠️ Debugging

### Problème : "cookies() can only be called in server context"

✅ **Solution :** Vous utilisez du code serveur dans un Client Component

```tsx
// ❌ BAD
"use client";
import { getCurrentUser } from "@/features/auth/api/auth.server";

// ✅ GOOD - Option 1: Retirer "use client"
import { getCurrentUser } from "@/features/auth/api/auth.server";

// ✅ GOOD - Option 2: Utiliser useAuth
"use client";
import { useAuth } from "@/features/auth/hooks/useAuth";
```

### Problème : User est null alors que je suis connecté

✅ **Vérifications :**
1. Les cookies sont-ils bien envoyés ? (credentials: "include")
2. Êtes-vous sur le même domaine ?
3. Le backend renvoie-t-il bien les cookies ?

```tsx
// Debug: vérifier les cookies
import { getCookieHeader } from "@/features/auth/lib/session";
const cookies = await getCookieHeader();
console.log("Cookies:", cookies);
```

### Problème : Flash de contenu non authentifié

✅ **Solution :** Protéger au niveau serveur, pas client

```tsx
// ❌ BAD - Protection client (flash)
"use client";
export default function Page() {
  const { user } = useAuth();
  if (!user) router.push("/login"); // Flash visible
}

// ✅ GOOD - Protection serveur (pas de flash)
export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // Redirect immédiat
}
```

## 📞 Support

Des questions ? Consultez :
1. [README.md](./README.md) - Documentation complète
2. [EXAMPLES.md](./EXAMPLES.md) - Exemples concrets
3. [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) - Guide de migration

## 🎉 C'est tout !

Vous êtes prêt à utiliser l'architecture hybride ! Commencez par un cas simple (afficher l'utilisateur) et progressez vers des cas plus complexes.

**Happy coding! 🚀**
