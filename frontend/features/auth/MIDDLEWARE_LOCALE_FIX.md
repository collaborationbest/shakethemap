# Fix : Locale undefined dans le middleware

## 🐛 Le problème

Vous avez peut-être rencontré ce problème :

```tsx
const { pathname, locale } = request.nextUrl;
console.log("locale:", locale); // undefined ❌
```

**Pourquoi ?** Parce que `request.nextUrl` n'a **pas de propriété `locale`** dans Next.js !

## ❓ D'où vient cette confusion ?

C'est une confusion courante car :
1. La documentation parle de "locale routing"
2. On pense que Next.js expose automatiquement la locale
3. Mais en réalité, la locale doit être **extraite manuellement** du pathname

## ✅ La solution

### Étape 1 : Extraire la locale du pathname

```tsx
import { routing } from "./lib/i18n/routing";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Parse locale from pathname: /en/dashboard -> "en"
  const pathSegments = pathname.split("/").filter(Boolean);
  const potentialLocale = pathSegments[0];

  // Check if first segment is a valid locale
  const locale = routing.locales.includes(potentialLocale as any)
    ? potentialLocale
    : routing.defaultLocale;

  console.log("locale:", locale); // "en" ✅
}
```

### Étape 2 : Créer pathname sans locale

```tsx
// Get pathname without locale prefix
const pathnameWithoutLocale = routing.locales.includes(potentialLocale as any)
  ? "/" + pathSegments.slice(1).join("/")
  : pathname;

// Examples:
// /en/dashboard -> /dashboard
// /fr/profile -> /profile
// /dashboard -> /dashboard (already without locale)
```

### Étape 3 : Utiliser pathnameWithoutLocale pour les comparaisons

```tsx
// ❌ WRONG - compare avec locale prefix
const protectedPaths = ["/dashboard", "/r/dashboard"];
if (protectedPaths.includes(pathname)) {
  // Ne matche jamais si pathname = "/en/dashboard"
}

// ✅ CORRECT - compare sans locale prefix
const protectedPaths = ["/dashboard", "/r/dashboard"];
if (protectedPaths.includes(pathnameWithoutLocale)) {
  // Matche correctement !
}
```

## 📋 Code complet

```tsx
// middleware.tsx
import { type NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./lib/i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(request: NextRequest) {
  // 1. Run next-intl middleware first
  const response = intlMiddleware(request);

  if (response.headers.get("Location")) {
    return response;
  }

  // 2. Extract locale from pathname
  const { pathname } = request.nextUrl;
  const pathSegments = pathname.split("/").filter(Boolean);
  const potentialLocale = pathSegments[0];

  const locale = routing.locales.includes(potentialLocale as any)
    ? potentialLocale
    : routing.defaultLocale;

  const pathnameWithoutLocale = routing.locales.includes(potentialLocale as any)
    ? "/" + pathSegments.slice(1).join("/")
    : pathname;

  console.log({
    pathname,              // /en/dashboard
    locale,                // en
    pathnameWithoutLocale, // /dashboard
  });

  // 3. Check protected paths (WITHOUT locale prefix)
  const protectedPaths = ["/dashboard", "/r/dashboard"];

  if (protectedPaths.includes(pathnameWithoutLocale)) {
    // Protected path logic...
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
```

## 🎯 Exemples de résultats

### URL : `/en/dashboard`
```js
{
  pathname: "/en/dashboard",
  locale: "en",
  pathnameWithoutLocale: "/dashboard"
}
```

### URL : `/fr/profile`
```js
{
  pathname: "/fr/profile",
  locale: "fr",
  pathnameWithoutLocale: "/profile"
}
```

### URL : `/dashboard` (pas de locale dans l'URL)
```js
{
  pathname: "/dashboard",
  locale: "en", // defaultLocale
  pathnameWithoutLocale: "/dashboard"
}
```

## 🚨 Erreurs courantes

### Erreur 1 : Comparer pathname avec protectedPaths

```tsx
// ❌ WRONG
const protectedPaths = ["/dashboard"];
if (protectedPaths.includes(pathname)) {
  // pathname = "/en/dashboard"
  // Ne matche pas "/dashboard" !
}

// ✅ CORRECT
if (protectedPaths.includes(pathnameWithoutLocale)) {
  // pathnameWithoutLocale = "/dashboard"
  // Matche !
}
```

### Erreur 2 : Construire redirectUrl avec pathname

```tsx
// ❌ WRONG
const redirectUrl = `${pathname}/login`; // /en/dashboard/login

// ✅ CORRECT
const redirectUrl = locale === routing.defaultLocale
  ? "/login"
  : `/${locale}/login`;
```

### Erreur 3 : Oublier le fallback sur defaultLocale

```tsx
// ❌ WRONG - locale sera undefined si pas dans l'URL
const locale = pathSegments[0];

// ✅ CORRECT - fallback sur defaultLocale
const locale = routing.locales.includes(pathSegments[0] as any)
  ? pathSegments[0]
  : routing.defaultLocale;
```

## 🔍 Debugging

Ajoutez ces logs pour débugger :

```tsx
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathSegments = pathname.split("/").filter(Boolean);

  console.log("=== MIDDLEWARE DEBUG ===");
  console.log("Original pathname:", pathname);
  console.log("Path segments:", pathSegments);
  console.log("First segment:", pathSegments[0]);
  console.log("Is valid locale?", routing.locales.includes(pathSegments[0] as any));
  console.log("Available locales:", routing.locales);
  console.log("Default locale:", routing.defaultLocale);
}
```

## 📚 Références

- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [next-intl Middleware](https://next-intl-docs.vercel.app/docs/routing/middleware)
- [NextURL API](https://nextjs.org/docs/app/api-reference/functions/next-request)

## ✅ Checklist

Après avoir appliqué la fix, vérifiez :

- [ ] `locale` est correctement détecté (pas undefined)
- [ ] `pathnameWithoutLocale` est utilisé pour comparer avec `protectedPaths`
- [ ] Les redirections incluent correctement la locale prefix
- [ ] Le middleware fonctionne avec et sans locale dans l'URL
- [ ] Les logs affichent les bonnes valeurs

**Voilà ! Votre middleware devrait maintenant correctement détecter la locale. 🎉**
