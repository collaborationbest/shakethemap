# Guide de Migration : Client-only → Architecture Hybride

Ce guide vous aide à migrer progressivement votre code d'une architecture 100% client vers l'architecture hybride client/serveur.

## Étape 1 : Identifier les opportunités

### Checklist de migration

Parcourez votre codebase et identifiez :

- [ ] Pages qui utilisent `useAuth()` mais n'ont pas d'interactivité
- [ ] Composants qui font `redirect` côté client si pas authentifié
- [ ] Routes protégées dans `middleware.tsx`
- [ ] Formulaires de login/register
- [ ] Calls API qui pourraient être des Server Actions

## Étape 2 : Migration par type de composant

### Cas 1 : Page simple qui affiche des données utilisateur

#### ❌ AVANT (Client Component)
```tsx
// app/dashboard/page.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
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

  return (
    <div>
      <h1>Welcome {user.email}</h1>
      <p>Role: {user.role}</p>
    </div>
  );
}
```

#### ✅ APRÈS (Server Component)
```tsx
// app/dashboard/page.tsx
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

**Bénéfices :**
- ✅ Pas de flash de contenu (loading state)
- ✅ SEO-friendly (contenu rendu côté serveur)
- ✅ Moins de JavaScript envoyé au client
- ✅ Redirection instantanée (pas d'attente côté client)

---

### Cas 2 : Middleware pour protection de routes

#### ❌ AVANT (Avec ancienne fonction)
```tsx
// middleware.tsx
import { getCurrentUserInServer } from "@/lib/auth/server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUserInServer();
  // user type: { id: string; role: string } | null

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // ...
}
```

#### ✅ APRÈS (Avec nouvelle API)
```tsx
// middleware.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUser();
  // user type: AuthUser | null (plus complet)

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Accès à plus de propriétés
  if (user.role === "pro") {
    // ...
  }
}
```

**Bénéfices :**
- ✅ Type `AuthUser` complet avec email, profile, etc.
- ✅ API cohérente avec le reste de l'app
- ✅ Meilleures utilities (hasRole, requireAuth, etc.)

---

### Cas 3 : Formulaire de login

#### ❌ AVANT (Client-side API call)
```tsx
// features/auth/components/LoginForm.tsx
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState } from "react";

export function LoginForm() {
  const { login } = useAuth();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.target as HTMLFormElement);
      await login({
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      });
    } catch (err) {
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ... */}
    </form>
  );
}
```

#### ✅ APRÈS (Server Action)
```tsx
// features/auth/components/LoginForm.tsx
"use client";

import { loginAction } from "@/features/auth/actions/auth.actions";
import { useFormState, useFormStatus } from "react-dom";

export function LoginForm() {
  const [state, formAction] = useFormState(loginAction, { success: true });

  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <SubmitButton />
      {state?.error && <p className="error">{state.error}</p>}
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

**Bénéfices :**
- ✅ Progressive enhancement (fonctionne même sans JS)
- ✅ Moins de code (pas de gestion d'état manuelle)
- ✅ Meilleure UX avec `useFormStatus`
- ✅ Redirect automatique côté serveur

---

### Cas 4 : Page avec données utilisateur + interactivité

#### ✅ SOLUTION : Architecture hybride

```tsx
// app/profile/page.tsx (Server Component)
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";
import { ProfileEditor } from "./ProfileEditor"; // Client Component

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Server Component : fetch initial data
  const profile = await fetchUserProfile(user.id);

  return (
    <div>
      <h1>Profile of {user.email}</h1>
      {/* Client Component pour l'édition interactive */}
      <ProfileEditor initialProfile={profile} />
    </div>
  );
}

// app/profile/ProfileEditor.tsx (Client Component)
"use client";

import { useState } from "react";
import { updateProfileAction } from "./actions";

export function ProfileEditor({ initialProfile }) {
  const [profile, setProfile] = useState(initialProfile);

  async function handleSave() {
    await updateProfileAction(profile);
  }

  return (
    <div>
      <input
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
```

**Pattern :**
- Server Component pour le fetch initial et la protection
- Client Component pour l'interactivité (formulaire, état local)
- Server Action pour les mutations

---

## Étape 3 : Patterns avancés

### Pattern : RoleGuard (Server Component)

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

// Usage dans une page
export default function RecruiterPage() {
  return (
    <RoleGuard allowedRoles={["pro"]}>
      <RecruiterDashboard />
    </RoleGuard>
  );
}
```

### Pattern : withAuth HOC (Server Component)

```tsx
// lib/guards/withAuth.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";

export function withAuth<P extends object>(
  Component: React.ComponentType<P & { user: AuthUser }>,
  options?: {
    requireRole?: string;
    redirectTo?: string;
  }
) {
  return async function AuthenticatedComponent(props: P) {
    const user = await getCurrentUser();

    if (!user) {
      redirect(options?.redirectTo || "/login");
    }

    if (options?.requireRole && user.role !== options.requireRole) {
      redirect("/unauthorized");
    }

    return <Component {...props} user={user} />;
  };
}

// Usage
const ProtectedPage = withAuth(
  function Page({ user }) {
    return <div>Hello {user.email}</div>;
  },
  { requireRole: "pro" }
);

export default ProtectedPage;
```

### Pattern : Optimistic Updates avec Server Actions

```tsx
"use client";

import { useOptimistic } from "react";
import { updateProfileAction } from "./actions";

export function ProfileForm({ initialProfile }) {
  const [optimisticProfile, setOptimisticProfile] = useOptimistic(
    initialProfile,
    (state, newProfile) => ({ ...state, ...newProfile })
  );

  async function handleSubmit(formData: FormData) {
    const newName = formData.get("name") as string;

    // Mise à jour optimiste
    setOptimisticProfile({ name: newName });

    // Server Action
    await updateProfileAction(formData);
  }

  return (
    <form action={handleSubmit}>
      <input name="name" defaultValue={optimisticProfile.name} />
      <button type="submit">Save</button>
    </form>
  );
}
```

---

## Étape 4 : Checklist de migration complète

### Pages

- [ ] Identifier toutes les pages avec `"use client"` et `useAuth()`
- [ ] Convertir en Server Components si pas d'interactivité
- [ ] Garder Client Components seulement pour l'UI interactive
- [ ] Utiliser pattern hybride (Server + Client) si nécessaire

### Formulaires

- [ ] Convertir les formulaires de login/register en Server Actions
- [ ] Utiliser `useFormState` et `useFormStatus`
- [ ] Ajouter progressive enhancement

### Middleware

- [ ] Mettre à jour les imports vers `auth.server.ts`
- [ ] Utiliser le type `AuthUser` complet
- [ ] Ajouter des guards par rôle si nécessaire

### Protection de routes

- [ ] Remplacer les checks client-side par Server Components
- [ ] Utiliser `RoleGuard` ou `withAuth` pour la réutilisabilité
- [ ] Ajouter des redirections au niveau middleware pour les routes sensibles

---

## Étape 5 : Tester

### Tests à effectuer

1. **Server Components**
   - [ ] La page se rend correctement côté serveur
   - [ ] Pas de flash de contenu
   - [ ] Redirect instantané si non authentifié

2. **Server Actions**
   - [ ] Les formulaires fonctionnent sans JavaScript
   - [ ] Les erreurs sont affichées correctement
   - [ ] Les redirections post-action fonctionnent

3. **Middleware**
   - [ ] Les routes protégées redirigent correctement
   - [ ] Les rôles sont vérifiés
   - [ ] Pas de boucle de redirection

4. **Performance**
   - [ ] Time to Interactive < 2s
   - [ ] Core Web Vitals améliorés
   - [ ] Taille du bundle JavaScript réduite

---

## Troubleshooting

### Erreur : "cookies() can only be called in server context"

**Cause :** Vous essayez d'utiliser `getCurrentUser()` dans un Client Component

**Solution :**
```tsx
// ❌ BAD
"use client";
import { getCurrentUser } from "@/features/auth/api/auth.server";

export default function Page() {
  const user = await getCurrentUser(); // ERROR
}

// ✅ GOOD - Option 1: Server Component
import { getCurrentUser } from "@/features/auth/api/auth.server";

export default async function Page() {
  const user = await getCurrentUser(); // OK
}

// ✅ GOOD - Option 2: Client Component avec useAuth
"use client";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function Page() {
  const { user } = useAuth(); // OK
}
```

### Erreur : "redirect() can only be called in server context"

**Cause :** Vous essayez d'utiliser `redirect()` de Next.js dans un Client Component

**Solution :**
```tsx
// ❌ BAD
"use client";
import { redirect } from "next/navigation";

export default function Page() {
  if (!user) redirect("/login"); // ERROR
}

// ✅ GOOD - Option 1: Server Component
import { redirect } from "next/navigation";

export default async function Page() {
  if (!user) redirect("/login"); // OK
}

// ✅ GOOD - Option 2: Client Component avec useRouter
"use client";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  useEffect(() => {
    if (!user) router.push("/login"); // OK
  }, [user]);
}
```

### Flash de contenu non authentifié

**Cause :** Protection au niveau Client Component

**Solution :** Déplacer la protection au niveau Server Component ou Middleware

```tsx
// ✅ Protection au niveau middleware (meilleur)
export async function middleware(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
}

// ✅ Protection au niveau Server Component
export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  // ...
}
```

---

## Résumé : Quand utiliser quoi ?

| Besoin | Solution | Exemple |
|--------|----------|---------|
| Afficher données utilisateur | Server Component | Page profil |
| Formulaire de login | Server Action | LoginForm |
| Protection de route globale | Middleware | Routes /dashboard/* |
| Protection de page spécifique | Server Component | Page settings |
| UI interactive avec auth | Client Component | Dropdown utilisateur |
| Mutation (logout, update) | Server Action | Bouton logout |
| État réactif complexe | Client Component | Chat, formulaire multi-étapes |

---

## Ressources

- [Next.js Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [React Server Components](https://react.dev/reference/react/use-server)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)

---

**Prêt à migrer ?** Commencez par les pages les plus simples (pages d'affichage sans interactivité) et progressez vers les plus complexes !
