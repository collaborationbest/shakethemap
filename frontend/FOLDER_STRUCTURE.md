# Frontend Folder Structure

This document provides a high-level overview of the frontend folder architecture.

## Root Folders

### `/app`
Next.js 13+ App Router directory containing all routes and pages. Organized with route groups like `(auth)`, `(employee)`, `(recruiter)`, and `(public)` to structure the application by user role and access level.

### `/components`
Reusable React components shared across the application. Includes UI primitives (buttons, forms, cards) built with shadcn/ui and Radix UI, as well as layout components (Header, Footer, navigation).

### `/features`
Feature-based modules containing business logic, API calls, and feature-specific components. Each feature (auth, profile, chat, map, offer, application) is self-contained with its own components, hooks, and utilities.

### `/hooks`
Custom React hooks for shared logic across the application. Includes hooks for forms, API integration, authentication state, and other reusable patterns.

### `/lib`
Utility functions, API clients, and shared configuration. Contains HTTP client setup, helper functions, and third-party library configurations.

### `/locales`
Internationalization (i18n) translation files organized by language (en, fr). Contains JSON files for different sections of the application to support multi-language functionality.

### `/types`
TypeScript type definitions and interfaces shared across the application. Contains domain models, API response types, and shared type utilities.

### `/public`
Static assets served directly by Next.js. Contains images, icons, fonts, robots.txt, sitemap.xml, and other public files accessible via URL paths.

## Configuration Files

- `next.config.js`: Next.js framework configuration
- `tailwind.config.ts`: TailwindCSS styling configuration with custom design tokens
- `tsconfig.json`: TypeScript compiler configuration
- `components.json`: shadcn/ui components configuration
- `middleware.tsx`: Next.js middleware for authentication and route protection
- `Dockerfile`: Docker container configuration for deployment
