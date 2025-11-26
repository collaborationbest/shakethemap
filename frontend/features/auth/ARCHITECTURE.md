# Architecture Hybride Client/Server - Diagramme & Flux de données

## Diagramme de l'architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NEXT.JS APP ROUTER                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────────────┐         ┌──────────────────────────┐          │
│  │   CLIENT COMPONENTS      │         │   SERVER COMPONENTS      │          │
│  │   ("use client")         │         │   (default)              │          │
│  │                          │         │                          │          │
│  │  ┌────────────────────┐  │         │  ┌────────────────────┐  │          │
│  │  │   useAuth() Hook   │  │         │  │  getCurrentUser()  │  │          │
│  │  │   (React Context)  │  │         │  │  (async function)  │  │          │
│  │  └──────┬─────────────┘  │         │  └──────┬─────────────┘  │          │
│  │         │                │         │         │                │          │
│  │         v                │         │         v                │          │
│  │  ┌────────────────────┐  │         │  ┌────────────────────┐  │          │
│  │  │  authService.ts    │  │         │  │ authService        │  │          │
│  │  │  (Client Service)  │  │         │  │ .server.ts         │  │          │
│  │  └──────┬─────────────┘  │         │  └──────┬─────────────┘  │          │
│  │         │                │         │         │                │          │
│  │         v                │         │         v                │          │
│  │  ┌────────────────────┐  │         │  ┌────────────────────┐  │          │
│  │  │  api/auth.ts       │  │         │  │ api/auth.server.ts │  │          │
│  │  │  (apiFetch)        │  │         │  │ (fetch + cookies)  │  │          │
│  │  └──────┬─────────────┘  │         │  └──────┬─────────────┘  │          │
│  │         │                │         │         │                │          │
│  └─────────┼────────────────┘         └─────────┼────────────────┘          │
│            │                                    │                           │
│            │                                    │                           │
│            v                                    v                           │
│   ┌────────────────────────────────────────────────────────┐                │
│   │              credentials: "include"                    │                │
│   │              cookies automatiques                      │                │
│   └────────────────────────────────────────────────────────┘                │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                           SERVER ACTIONS                                    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────┐        │
│  │  "use server"                                                   │        │
│  │                                                                 │        │
│  │  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐    │        │
│  │  │  loginAction() │  │ registerAction │  │  logoutAction() │    │        │
│  │  └────────┬───────┘  └────────┬───────┘  └ ────────┬───────┘    │        │
│  │           │                   │                    │            │        │
│  │           └───────────────────┴────────────────────┘            │        │
│  │                              │                                  │        │
│  │                              v                                  │        │
│  │                      Direct Backend Call                        │        │
│  └──────────────────────────────┼──────────────────────────────────┘        │
│                                 │                                           │
└─────────────────────────────────┼───────────────────────────────────────────┘
                                  │
                                  v
                    ┌──────────────────────────┐
                    │    NESTJS BACKEND API    │
                    │    /auth/login           │
                    │    /auth/register        │
                    │    /auth/me              │
                    │    /auth/logout          │
                    └──────────────────────────┘
```

## Flux de données détaillés

### 1. Client Component - Login via useAuth

```
User clicks "Login"
       │
       v
┌─────────────────────────────┐
│ LoginForm.tsx               │
│ ("use client")              │
│                             │
│ const { login } = useAuth() │
│ login(email, password)      │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ useAuth Hook                │
│ (React Context)             │
│                             │
│ setUser(response.user)      │
│ router.push('/dashboard')   │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ authService.ts              │
│ (Client Service Layer)      │
│                             │
│ await authApi.login(dto)    │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ api/auth.ts                 │
│ (HTTP Client Layer)         │
│                             │
│ apiFetch("/auth/login", {   │
│   method: "POST",           │
│   credentials: "include"    │
│ })                          │
└──────────┬──────────────────┘
           │
           v
    Backend API (/auth/login)
           │
           v
    Response + Set-Cookie
```

### 2. Server Component - Get User on Page Load

```
User navigates to /dashboard
       │
       v
┌─────────────────────────────┐
│ DashboardPage.tsx           │
│ (Server Component)          │
│                             │
│ const user = await          │
│   getCurrentUser()          │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ api/auth.server.ts          │
│                             │
│ const cookieHeader =        │
│   await getCookieHeader()   │
│                             │
│ fetch("/auth/me", {         │
│   headers: {                │
│     Cookie: cookieHeader    │
│   }                         │
│ })                          │
└──────────┬──────────────────┘
           │
           v
    Backend API (/auth/me)
           │
           v
    Response { data: user }
           │
           v
    Server-rendered HTML
```

### 3. Server Action - Login (alternative moderne)

```
User submits form
       │
       v
┌─────────────────────────────┐
│ LoginForm.tsx               │
│ ("use client")              │
│                             │
│ <form action={handleSubmit}>│
│                             │
│ await loginAction(data)     │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ auth.actions.ts             │
│ "use server"                │
│                             │
│ fetch("/auth/login", {      │
│   credentials: "include"    │
│ })                          │
│                             │
│ redirect("/dashboard")      │
└──────────┬──────────────────┘
           │
           v
    Backend API (/auth/login)
           │
           v
    Response + Set-Cookie
           │
           v
    Automatic redirect
```

### 4. Middleware - Route Protection

```
Request to /dashboard
       │
       v
┌─────────────────────────────┐
│ middleware.ts               │
│                             │
│ const user = await          │
│   getCurrentUser()          │
│                             │
│ if (!user) {                │
│   redirect("/login")        │
│ }                           │
└──────────┬──────────────────┘
           │
           v
┌─────────────────────────────┐
│ api/auth.server.ts          │
│                             │
│ fetch("/auth/me", {         │
│   headers: {                │
│     Cookie: cookieHeader    │
│   }                         │
│ })                          │
└──────────┬──────────────────┘
           │
           v
    Backend API (/auth/me)
           │
           v
    Response { data: user }
           │
           v
    Allow or Redirect
```

## Comparaison : Avant vs Après

### AVANT (Architecture 100% Client)

```
┌──────────────────────────────────────┐
│ Page Component ("use client")        │
│                                      │
│ const { user } = useAuth()           │
│                                      │
│ useEffect(() => {                    │
│   if (!user) router.push('/login')   │
│ }, [user])                           │
└──────────────────────────────────────┘
                │
                v
        Client-side check
        (Flash of content)
        (SEO issues)
```

### APRÈS (Architecture Hybride)

#### Option A: Server Component
```
┌──────────────────────────────────────┐
│ Page Component (Server)              │
│                                      │
│ const user = await getCurrentUser()  │
│                                      │
│ if (!user) redirect('/login')        │
└──────────────────────────────────────┘
                │
                v
        Server-side check
        (No flash)
        (SEO friendly)
        (Faster)
```

#### Option B: Middleware
```
┌──────────────────────────────────────┐
│ middleware.ts                        │
│                                      │
│ if (protectedPath) {                 │
│   const user = await getCurrentUser()│
│   if (!user) redirect('/login')      │
│ }                                    │
└──────────────────────────────────────┘
                │
                v
        Edge-level check
        (Fastest)
        (Before page load)
```

## Décisions d'architecture : Quand utiliser quoi ?

### Utilisez Server Components quand :
- ✅ Affichage de données utilisateur
- ✅ Pages qui n'ont pas besoin d'interactivité
- ✅ SEO est important
- ✅ Performance de chargement initial critique

### Utilisez Client Components (useAuth) quand :
- ✅ Interactivité complexe (formulaires, animations)
- ✅ État réactif nécessaire
- ✅ Composants partagés qui gèrent l'auth UI

### Utilisez Server Actions quand :
- ✅ Mutations (login, register, logout)
- ✅ Formulaires progressifs
- ✅ Pas besoin de JavaScript côté client

### Utilisez Middleware quand :
- ✅ Protection de routes globale
- ✅ Redirections basées sur le rôle
- ✅ Vérification avant même le rendu

## Performance Metrics

| Méthode | Time to Interactive | SEO | JavaScript Size | Server Load |
|---------|-------------------|-----|-----------------|-------------|
| Client useAuth | ~2-3s | ❌ Poor | 📦 Large | ⚡ Low |
| Server Component | ~0.5-1s | ✅ Excellent | 📦 Minimal | ⚡ Medium |
| Server Action | ~0.5-1s | ✅ Excellent | 📦 Small | ⚡ Medium |
| Middleware | ~0.1-0.3s | ✅ Excellent | 📦 None | ⚡ High |

## Sécurité

### Client-side (useAuth)
- ⚠️ Tokens/user visibles dans React DevTools
- ⚠️ Peut être manipulé côté client
- ✅ Cookies HTTP-only protègent les credentials

### Server-side (getCurrentUser)
- ✅ Tokens jamais exposés au client
- ✅ Validation côté serveur uniquement
- ✅ Cookies gérés par Next.js
- ✅ Pas de manipulation possible

## Exemples de patterns hybrides

### Pattern 1: Server Component + Client interactivity

```tsx
// app/dashboard/page.tsx (Server Component)
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { UserMenu } from "./UserMenu"; // Client Component

export default async function DashboardPage() {
  const user = await getCurrentUser(); // Server-side fetch

  return (
    <div>
      <h1>Welcome {user.email}</h1>
      <UserMenu user={user} /> {/* Client component for interactivity */}
    </div>
  );
}

// app/dashboard/UserMenu.tsx (Client Component)
"use client";

import { useAuth } from "@/features/auth";

export function UserMenu({ user: initialUser }) {
  const { logout } = useAuth(); // Only for logout action

  return (
    <div>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Pattern 2: Server Action pour formulaires

```tsx
// app/login/page.tsx (Server Component)
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return <LoginForm />;
}

// app/login/LoginForm.tsx (Client Component)
"use client";

import { loginAction } from "@/features/auth/actions/auth.actions";
import { useFormState } from "react-dom";

export function LoginForm() {
  const [state, formAction] = useFormState(loginAction, null);

  return (
    <form action={formAction}>
      <input name="email" required />
      <input name="password" type="password" required />
      <button type="submit">Login</button>
      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
```

## Conclusion

Cette architecture hybride offre :

1. **Flexibilité** : Choix entre client et serveur selon les besoins
2. **Performance** : Server Components par défaut, Client quand nécessaire
3. **Sécurité** : Validation et authentification côté serveur
4. **Developer Experience** : API claire, types partagés, migration progressive
5. **SEO** : Server-side rendering pour les pages importantes
6. **Maintenabilité** : Séparation claire des responsabilités

C'est une architecture **production-ready** qui suit les best practices Next.js 13+ et React Server Components.
