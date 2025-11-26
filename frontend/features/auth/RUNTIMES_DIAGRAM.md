# Diagramme des Runtimes - Où s'exécute votre code ?

## 🌍 Vue d'ensemble géographique

```
                    UTILISATEUR (Paris)
                           │
                           │ HTTP Request
                           ↓
        ┌──────────────────────────────────────┐
        │   EDGE RUNTIME (CDN Paris)           │
        │   - Middleware                       │
        │   - getCurrentUserFast()             │  ← ~1ms
        │   - JWT decode local                 │
        └──────────────────────────────────────┘
                           │
                           │ Continue ou Redirect
                           ↓
        ┌──────────────────────────────────────┐
        │   SERVER RUNTIME (Next.js Server)    │
        │   - Server Components                │
        │   - getCurrentUser() → API call      │  ← ~100-200ms
        │   - Database queries                 │
        └──────────────────────────────────────┘
                           │
                           │ HTML Response
                           ↓
        ┌──────────────────────────────────────┐
        │   CLIENT RUNTIME (Browser)           │
        │   - useAuth() hook                   │
        │   - Client Components                │
        │   - React hydration                  │
        └──────────────────────────────────────┘
```

## 🔄 Flux d'une requête typique

### Scénario : User visite /dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│ ÉTAPE 1: Edge Runtime (Middleware)                              │
│ Location: CDN le plus proche de l'utilisateur                   │
│ Time: ~1-5ms                                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Request arrive au edge le plus proche                       │
│     GET /dashboard                                               │
│     Cookie: access_token=eyJhbG...                               │
│                                                                  │
│  2. middleware.ts s'exécute                                      │
│     const user = await getCurrentUserFast()                      │
│     ↓                                                            │
│     Decode JWT localement (pas de network)                       │
│     Check expiration                                             │
│     Return { id, email, role }                                   │
│                                                                  │
│  3. Décision de routing                                          │
│     if (!user) redirect("/login")       → Fin (redirect)        │
│     if (user.role === "pro") redirect() → Fin (redirect)        │
│     else continue                       → Étape 2               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ (si continue)
┌─────────────────────────────────────────────────────────────────┐
│ ÉTAPE 2: Server Runtime (Server Component)                      │
│ Location: Serveur Next.js (peut être loin géographiquement)    │
│ Time: ~50-200ms                                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. app/dashboard/page.tsx s'exécute                             │
│     export default async function DashboardPage()                │
│                                                                  │
│  2. Verification complète (optionnel)                            │
│     const user = await getCurrentUser()                          │
│     ↓                                                            │
│     fetch("http://backend/auth/me")  ← Network call             │
│     Backend vérifie JWT + database                               │
│     Return user data                                             │
│                                                                  │
│  3. Fetch données utilisateur                                    │
│     const stats = await fetchUserStats(user.id)                  │
│     const offers = await fetchOffers()                           │
│                                                                  │
│  4. Render HTML                                                  │
│     return <div>...</div>                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ (HTML + JavaScript)
┌─────────────────────────────────────────────────────────────────┐
│ ÉTAPE 3: Client Runtime (Browser)                               │
│ Location: Navigateur de l'utilisateur                           │
│ Time: Variable                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. HTML affiché immédiatement                                   │
│     <div>Dashboard content...</div>                              │
│                                                                  │
│  2. JavaScript téléchargé et exécuté                             │
│     React hydration                                              │
│                                                                  │
│  3. Client Components deviennent interactifs                     │
│     <button onClick={...}>Logout</button>                        │
│     useAuth() hook s'initialise                                  │
│                                                                  │
│  4. Interactions utilisateur                                     │
│     Click → State update → Re-render                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📍 Où s'exécute chaque fichier ?

```
frontend/
│
├── middleware.tsx                    → 🌍 EDGE RUNTIME
│   import { getCurrentUserFast }     → Decode JWT local (1ms)
│
├── app/
│   ├── layout.tsx                    → 🖥️ SERVER RUNTIME
│   │   import { getCurrentUser }     → Peut faire API call
│   │
│   ├── dashboard/
│   │   ├── page.tsx                  → 🖥️ SERVER RUNTIME
│   │   │   export default async      → Server Component
│   │   │
│   │   └── ClientButton.tsx          → 💻 CLIENT RUNTIME
│   │       "use client"              → Dans le browser
│   │       import { useAuth }        → Client hook
│   │
│   └── api/
│       └── route.ts                  → 🖥️ SERVER RUNTIME (default)
│           export const runtime =     → Ou EDGE si spécifié
│
└── features/auth/
    ├── lib/jwt.ts                    → 📦 LIBRARY (utilisé où importé)
    ├── api/auth.server.ts            → 📦 LIBRARY (pour server/edge)
    ├── api/auth.ts                   → 📦 LIBRARY (pour client)
    └── hooks/useAuth.tsx             → 📦 LIBRARY (pour client only)
```

## 🎯 Règles d'import selon le runtime

### 🌍 Edge Runtime (Middleware)

```tsx
// middleware.tsx

// ✅ CAN USE
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getCurrentUserFast } from "@/features/auth/api/auth.server";
import { getUserFromCookie } from "@/features/auth/lib/jwt";

// ❌ CANNOT USE
import { getCurrentUser } from "@/features/auth/api/auth.server"; // Lent
import fs from "fs"; // Node.js API
import { useAuth } from "@/features/auth/hooks/useAuth"; // React hook
```

### 🖥️ Server Runtime (Server Components)

```tsx
// app/dashboard/page.tsx

// ✅ CAN USE
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { getCurrentUserFast } from "@/features/auth/api/auth.server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db"; // Database
import fs from "fs"; // Node.js APIs

// ❌ CANNOT USE
import { useAuth } from "@/features/auth/hooks/useAuth"; // React hook
import { useState } from "react"; // Client hooks
```

### 💻 Client Runtime (Client Components)

```tsx
// components/UserMenu.tsx
"use client";

// ✅ CAN USE
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ❌ CANNOT USE
import { getCurrentUser } from "@/features/auth/api/auth.server";
import { cookies } from "next/headers"; // Server only
import fs from "fs"; // Node.js
```

## 🔍 Comment vérifier où mon code s'exécute ?

### Méthode 1 : Console logs

```tsx
// Dans middleware.tsx
export async function middleware(request: NextRequest) {
  console.log("🌍 [EDGE] Middleware executing");
  console.log("Location:", process.env.VERCEL_REGION || "local");
}

// Dans Server Component
export default async function Page() {
  console.log("🖥️ [SERVER] Server Component rendering");
  console.log("Process ID:", process.pid);
}

// Dans Client Component
"use client";
export default function Component() {
  console.log("💻 [CLIENT] Client Component mounting");
  console.log("User Agent:", navigator.userAgent);
}
```

### Méthode 2 : Feature detection

```tsx
function detectRuntime() {
  // Edge Runtime
  if (typeof EdgeRuntime !== "undefined") {
    return "edge";
  }

  // Server Runtime
  if (typeof window === "undefined") {
    return "server";
  }

  // Client Runtime
  return "client";
}
```

## ⚡ Performance : Impact du runtime

### Test : Authentifier l'utilisateur

```tsx
// ❌ MAUVAIS : API call depuis Edge
export async function middleware(request: NextRequest) {
  const start = performance.now();

  // Call API depuis Edge vers Server distant
  const user = await getCurrentUser(); // 100-300ms

  console.log(`Edge → Server API: ${performance.now() - start}ms`);
}

// ✅ BON : JWT decode en Edge
export async function middleware(request: NextRequest) {
  const start = performance.now();

  // Decode JWT localement dans l'Edge
  const user = await getCurrentUserFast(); // ~1ms

  console.log(`Edge JWT decode: ${performance.now() - start}ms`);
}
```

**Résultats typiques :**

| Méthode | Edge (Paris) | Edge (Tokyo) | Edge (New York) |
|---------|--------------|--------------|-----------------|
| getCurrentUser() | 120ms | 350ms | 180ms |
| getCurrentUserFast() | 1ms | 1ms | 1ms |

**Conclusion : La latence réseau varie, JWT decode est constant ! ⚡**

## 🗺️ Déploiement géographique

```
            Votre Backend (1 serveur)
                     │
                     │ Frankfurt, Germany
                     ▼
              [Next.js Server]
              [MySQL Database]


            Edge Network (global)
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
    [CDN Paris]  [CDN Tokyo]  [CDN NYC]
    - Middleware - Middleware - Middleware
    - Static    - Static     - Static
```

**Distance Edge ↔ Backend :**
- Paris → Frankfurt : ~50ms
- Tokyo → Frankfurt : ~250ms
- NYC → Frankfurt : ~100ms

**C'est pourquoi JWT decode en Edge est crucial ! 🚀**

## 📊 Matrice de décision

| Je veux... | Runtime | Fonction |
|-----------|---------|----------|
| Bloquer route non-auth | Edge | `getCurrentUserFast()` |
| Router par rôle | Edge | `getCurrentUserFast()` |
| Afficher dashboard | Server | `getCurrentUser()` ou `Fast` |
| Traiter paiement | Server | `getCurrentUser()` |
| Bouton logout interactif | Client | `useAuth()` |
| Form avec validation | Client | `useAuth()` + Server Action |

## 🎓 Résumé

1. **Middleware = Edge Runtime**
   - Proche de l'utilisateur géographiquement
   - Ultra-rapide mais limité
   - Utilisez `getCurrentUserFast()`

2. **Server Components = Node.js Runtime**
   - Serveur centralisé
   - Accès complet (DB, APIs, etc.)
   - Utilisez `getCurrentUser()` si besoin

3. **Client Components = Browser**
   - Navigateur de l'utilisateur
   - Interactif mais pas sécurisé
   - Utilisez `useAuth()`

**Votre question était excellente : le middleware ne s'exécute effectivement NI sur le serveur classique, NI dans le navigateur, mais dans l'Edge Runtime ! C'est un environnement à part. 🎯**
