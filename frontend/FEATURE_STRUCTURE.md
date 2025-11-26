# Features Folder Structure

This document explains the organization of the `/features` directory and the common patterns used across feature modules.

## Overview

The features directory follows a feature-based architecture where each business domain is self-contained with its own components, logic, and types. This approach promotes modularity, reusability, and maintainability.

## Feature Modules

### `/address`
Address management functionality including address input, validation, and geocoding. Used across the application for location-based features.

### `/ai`
AI-powered features and integrations. Contains logic for intelligent suggestions, content generation, and machine learning capabilities.

### `/api`
Centralized API client configurations and shared HTTP utilities. Contains base API configurations used by other features.

### `/application`
Job application management system. Handles application submissions, status tracking, and application-related workflows for employees.

### `/auth`
Authentication and authorization system. Includes login, registration, password reset, JWT token management, and session handling. Contains extensive documentation about the auth architecture.

### `/candidate`
Candidate profile management and public-facing candidate pages. Handles employee profile display and candidate-specific features.

### `/chat`
Real-time messaging system between recruiters and candidates. Includes conversation management, message history, and chat UI components.

### `/map`
Interactive map interface for job search. Contains map components, location-based filtering, and geospatial utilities using Leaflet.

### `/offer`
Job offer creation, management, and display. Handles offer listings, offer details, and recruiter-side offer management.

### `/profile`
User profile management for both employees and recruiters. Includes profile forms, validation, and profile-specific components.

### `/recruiter`
Recruiter-specific features and workflows. Contains recruiter dashboard, candidate management, and recruiter-only functionality.

## Common Feature Structure

Most features follow this internal organization:

### `/components`
Feature-specific React components. These components are scoped to the feature and not shared globally.

### `/api`
API client functions for backend communication. Contains fetch functions and API endpoint definitions specific to the feature.

### `/hooks`
Custom React hooks encapsulating feature logic. Includes hooks for data fetching, state management, and business logic.

### `/services`
Business logic and data transformation services. Separates complex logic from components and hooks.

### `/types`
TypeScript interfaces and types specific to the feature domain. Includes DTOs, domain models, and API response types.

### `/utils`
Utility functions and helpers specific to the feature. Contains formatting, validation, and transformation utilities.

### `/validation`
Zod schemas and validation logic for forms and data validation within the feature.

### `/config`
Feature-specific configuration constants and settings.

### `/actions`
Server actions for Next.js (when applicable). Contains server-side logic for mutations and data operations.

## Design Principles

1. **Self-contained**: Each feature should be as independent as possible
2. **Clear boundaries**: Features communicate through well-defined interfaces
3. **Reusability**: Shared code lives in the feature's internal structure or is promoted to `/lib` or `/hooks`
4. **Scalability**: Easy to add new features without affecting existing ones
5. **Testability**: Features can be tested in isolation

## Usage Example

```typescript
// Importing from a feature
import { LoginForm } from '@/features/auth/components/LoginForm'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { loginUser } from '@/features/auth/api/auth.server'
import type { LoginCredentials } from '@/features/auth/types'
```

## When to Create a New Feature

Create a new feature module when:
- You have a distinct business domain or capability
- The functionality requires multiple components, hooks, and services
- The feature has its own data models and API endpoints
- You want to encapsulate related functionality together

For simple, shared utilities or components, consider using `/lib`, `/components`, or `/hooks` instead.
