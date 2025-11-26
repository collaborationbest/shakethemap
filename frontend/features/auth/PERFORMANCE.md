# Performance Optimization - JWT vs API Calls

## Question : Faut-il toujours appeler l'API backend ?

**Réponse courte :** NON ! On peut décoder le JWT directement pour les checks rapides.

## Comparaison des approches

### Approche 1 : API Call (getCurrentUser) - LENT mais SÛR

```tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUser(); // ~50-200ms
  // ⚠️ Call réseau à chaque requête !
}
```

**Performance :**
- ⏱️ ~50-200ms par requête
- 🌐 Network call au backend
- 🔒 Vérification complète avec le backend

**Quand utiliser :**
- Server Components avec données sensibles
- Opérations financières
- Actions admin
- Besoin de données fraîches du backend

---

### Approche 2 : JWT Decode (getCurrentUserFast) - RAPIDE mais moins sûr

```tsx
import { getCurrentUserFast } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUserFast(); // ~1ms
  // ✅ Pas de call réseau, juste décodage du JWT
}
```

**Performance :**
- ⚡ ~1ms par requête
- 📦 Pas de network call
- ⚠️ Pas de vérification backend (signature JWT seulement)

**Quand utiliser :**
- Middleware (s'exécute sur chaque requête)
- Routing et redirections
- Checks de rôle pour l'UI
- Décisions non-sensibles

---

## Exemples concrets

### 1. Middleware optimisé (RECOMMANDÉ)

```tsx
// middleware.ts
import { getCurrentUserFast } from "@/features/auth/api/auth.server";
import { type NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protected routes
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/r/")) {
    // ✅ Fast JWT decode (no API call)
    const user = await getCurrentUserFast();

    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Role-based routing
    if (pathname.startsWith("/r/") && user.role !== "pro") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if (pathname.startsWith("/dashboard") && user.role === "pro") {
      return NextResponse.redirect(new URL("/r/dashboard", request.url));
    }
  }

  return NextResponse.next();
}
```

**Résultat :**
- ⚡ 200x plus rapide qu'avec API call
- 🚀 Edge runtime compatible
- 💰 Économie de coûts backend

---

### 2. Server Component avec données sensibles

```tsx
// app/settings/page.tsx
import { getCurrentUser } from "@/features/auth/api/auth.server";
// ❌ PAS getCurrentUserFast ici !

export default async function SettingsPage() {
  // ✅ Full verification avec API call
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  // Données sensibles
  const paymentInfo = await getPaymentInfo(user.id);

  return (
    <div>
      <h1>Settings</h1>
      <PaymentDetails data={paymentInfo} />
    </div>
  );
}
```

**Pourquoi :** Les données de paiement sont sensibles, on veut une vérification complète.

---

### 3. Approche hybride (BEST PRACTICE)

```tsx
// app/dashboard/page.tsx
import { getCurrentUserFast, getCurrentUser } from "@/features/auth/api/auth.server";

export default async function DashboardPage() {
  // 1. Fast check pour le routing
  const userFast = await getCurrentUserFast();

  if (!userFast) {
    redirect("/login");
  }

  // 2. Full verification pour les données
  const user = await getCurrentUser();

  // 3. Fetch user data
  const profile = await fetchProfile(user.id);

  return (
    <div>
      <h1>Dashboard - {user.email}</h1>
      <Profile data={profile} />
    </div>
  );
}
```

**Note :** En pratique, pour les Server Components, utilisez directement `getCurrentUser()` car la différence de performance est négligeable (une seule fois au chargement de page).

---

## Matrice de décision

| Contexte | Fonction à utiliser | Raison |
|----------|-------------------|---------|
| 🔄 Middleware | `getCurrentUserFast()` | Performance critique, s'exécute sur CHAQUE requête |
| 📄 Server Component (public) | `getCurrentUserFast()` | Juste pour affichage conditionnel |
| 🔒 Server Component (sensitive) | `getCurrentUser()` | Données sensibles, besoin de vérification |
| 💰 Payment operations | `getCurrentUser()` | Sécurité maximale requise |
| 👤 Profile page | `getCurrentUser()` | Données utilisateur à jour |
| 🎨 Layout/UI | `getCurrentUserFast()` | Juste pour affichage |
| ⚙️ Admin operations | `getCurrentUser()` | Vérification stricte |

---

## Architecture technique

### JWT Structure (exemple)

```json
{
  "sub": "user-123",
  "email": "user@example.com",
  "role": "employee",
  "subRole": "baker",
  "profileComplete": true,
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Fonctions disponibles

```tsx
// 1. Décodage simple (rapide)
import { getUserFromCookie } from "@/features/auth/lib/jwt";
const user = await getUserFromCookie(); // ~1ms

// 2. Décodage + vérification signature (moyen)
import { getVerifiedUserFromCookie } from "@/features/auth/lib/jwt";
const user = await getVerifiedUserFromCookie(); // ~5-10ms

// 3. API call complet (lent mais sûr)
import { getCurrentUser } from "@/features/auth/api/auth.server";
const user = await getCurrentUser(); // ~50-200ms
```

---

## Configuration requise

### 1. Installer la dépendance jose

```bash
npm install jose
```

### 2. Variables d'environnement

```env
# Pour vérification de signature JWT (optionnel)
JWT_ACCESS_SECRET=your-secret-key-here
```

### 3. Ajuster le nom du cookie

Dans `frontend/features/auth/lib/jwt.ts`, ajustez selon votre backend :

```tsx
const accessToken =
  cookieStore.get("access_token")?.value ||  // Nom cookie 1
  cookieStore.get("accessToken")?.value ||   // Nom cookie 2
  cookieStore.get("jwt")?.value;             // Nom cookie 3
```

---

## Impact sur les performances

### Avant (avec API calls dans middleware)

```
Middleware execution: ~100-200ms par requête
- 10 pages vues = 1-2 secondes de overhead
- 100 pages vues = 10-20 secondes de overhead
- Coût backend : N requêtes /auth/me
```

### Après (avec JWT decode dans middleware)

```
Middleware execution: ~1ms par requête
- 10 pages vues = 10ms de overhead
- 100 pages vues = 100ms de overhead
- Coût backend : 0 requêtes /auth/me
```

**Économie : 100-200x plus rapide ! 🚀**

---

## Sécurité : Compromis à comprendre

### getCurrentUserFast() (JWT decode)

✅ **Avantages :**
- Très rapide
- Pas de charge backend
- Suffisant pour routing/UI

⚠️ **Limitations :**
- Ne détecte pas si l'utilisateur a été banni (jusqu'à expiration du JWT)
- Ne détecte pas les changements de rôle (jusqu'à renouvellement du JWT)
- Pas de vérification backend

### getCurrentUser() (API call)

✅ **Avantages :**
- État à jour en temps réel
- Détecte les bans immédiatement
- Vérification backend complète

⚠️ **Inconvénients :**
- Plus lent
- Charge sur le backend
- Coût infrastructure

---

## Exemples de migration

### Avant (middleware lent)

```tsx
// ❌ SLOW - Call API sur chaque requête
import { getCurrentUser } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUser(); // ~100ms
  if (!user) return NextResponse.redirect("/login");
}
```

### Après (middleware optimisé)

```tsx
// ✅ FAST - Decode JWT localement
import { getCurrentUserFast } from "@/features/auth/api/auth.server";

export async function middleware(request: NextRequest) {
  const user = await getCurrentUserFast(); // ~1ms
  if (!user) return NextResponse.redirect("/login");
}
```

**Gain : 100x plus rapide ! ⚡**

---

## FAQ

### Q1 : Est-ce que c'est sécurisé de décoder le JWT côté Next.js ?

**R :** Oui, si vous comprenez les limitations :
- ✅ OK pour routing et UI
- ❌ PAS OK pour opérations sensibles
- ✅ Le JWT a une signature cryptographique
- ✅ On vérifie l'expiration

### Q2 : Faut-il partager le JWT_ACCESS_SECRET ?

**R :** Non, pas obligatoire !
- `getUserFromCookie()` : décode seulement, pas besoin du secret
- `getVerifiedUserFromCookie()` : vérifie la signature, nécessite le secret
- Pour le middleware, le décodage suffit généralement

### Q3 : Que se passe-t-il si l'utilisateur est banni ?

**R :** Avec `getCurrentUserFast()` :
- ❌ Le ban n'est pas détecté immédiatement
- ⏱️ Détection à l'expiration du JWT (généralement 15min-1h)
- ✅ Pour ban immédiat, utilisez `getCurrentUser()` sur les pages sensibles

### Q4 : Puis-je utiliser getCurrentUserFast() partout ?

**R :** NON ! Règle simple :
- Middleware → `getCurrentUserFast()`
- UI/Layout → `getCurrentUserFast()`
- Données sensibles → `getCurrentUser()`

---

## Monitoring

Pour mesurer l'impact, ajoutez des logs :

```tsx
export async function middleware(request: NextRequest) {
  const start = performance.now();

  const user = await getCurrentUserFast();

  const duration = performance.now() - start;
  console.log(`[Middleware] Auth check: ${duration.toFixed(2)}ms`);

  // ...
}
```

---

## Résumé

1. **Middleware** : Utilisez `getCurrentUserFast()` (JWT decode)
2. **UI/Layout** : Utilisez `getCurrentUserFast()` si juste pour affichage
3. **Données sensibles** : Utilisez `getCurrentUser()` (API call)
4. **Admin/Payment** : Toujours `getCurrentUser()` (API call)

**Performance gain : 100-200x sur le middleware ! 🚀**
