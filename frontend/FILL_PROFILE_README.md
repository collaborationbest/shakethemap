# Système de Remplissage de Profil - Documentation

## Vue d'ensemble

Le système de remplissage de profil permet aux utilisateurs (employés) de compléter leur profil en 4 étapes progressives. Les données sont sauvegardées automatiquement dans le `localStorage` à chaque étape, permettant une navigation fluide entre les étapes.

## Architecture

### Structure des fichiers

```
frontend/
├── app/[locale]/(employee)/(fillprofile)/fill/
│   ├── 1/page.tsx          # Étape 1: Téléphone + Date de naissance
│   ├── 2/page.tsx          # Étape 2: Expérience, diplôme, compétences, CV
│   ├── 3/page.tsx          # Étape 3: Parcours, motivations, points forts, attentes (optionnel)
│   └── 4/page.tsx          # Étape 4: Récapitulatif et confirmation
│
└── lib/api/profile/
    ├── fill-profile.ts     # API et gestion localStorage
    └── cv-storage.ts       # Cache mémoire pour le fichier CV
```

## Les 4 Étapes

### Étape 1: Informations de contact
**Route:** `/fill/1`

**Champs obligatoires:**
- Téléphone (format français validé)
- Date de naissance (âge minimum 16 ans)

**Validations:**
- Format téléphone: Regex français `^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$`
- Âge: Entre 16 et 100 ans

### Étape 2: Expérience professionnelle
**Route:** `/fill/2`

**Champs obligatoires:**
- Expérience (années) - Number input, 0-60 ans
- Diplôme - Text input, minimum 2 caractères
- Compétences - Textarea, 10-500 caractères

**Champs optionnels:**
- CV - Upload PDF/Word, max 5MB

**Validations:**
- Types de fichiers acceptés: `.pdf`, `.doc`, `.docx`
- Taille maximale: 5MB

### Étape 3: Informations complémentaires (OPTIONNEL)
**Route:** `/fill/3`

**Tous les champs sont optionnels:**
- Parcours professionnel (max 1000 caractères)
- Motivations (max 500 caractères)
- Points forts (max 500 caractères)
- Attentes du poste (max 500 caractères)

**Fonctionnalités:**
- Bouton "Passer cette étape" disponible
- Possibilité de laisser tous les champs vides

### Étape 4: Récapitulatif et confirmation
**Route:** `/fill/4`

**Fonctionnalités:**
- Affichage de toutes les données saisies
- Bouton "Modifier" pour chaque section (retour à l'étape concernée)
- Validation finale avant soumission
- Gestion des erreurs API avec messages contextuels

## Gestion des données

### LocalStorage

Les données des étapes 1, 2 et 3 sont automatiquement sauvegardées dans `localStorage` sous la clé `profileFillData`.

**Structure des données:**
```typescript
{
  step1: {
    phone: string;
    birthDate: string;
  },
  step2: {
    experience: string;
    diploma: string;
    skills: string;
    cv: null;  // File non sérialisable
    cvName?: string;  // Nom du fichier pour affichage
  },
  step3: {
    background: string;
    motivations: string;
    strengths: string;
    expectations: string;
  }
}
```

### Gestion du CV

Le fichier CV ne peut pas être stocké dans `localStorage` car les objets `File` ne sont pas sérialisables. Solution:

1. **Cache mémoire** (`cv-storage.ts`): Stockage temporaire du fichier en mémoire
2. **cvName**: Sauvegarde du nom du fichier dans localStorage pour affichage
3. **Upload à la confirmation**: Le fichier est uploadé uniquement lors de la soumission finale

**API cv-storage:**
```typescript
storeCvFile(file: File): void         // Stocke en mémoire
getCvFile(): File | null              // Récupère le fichier
clearCvFile(): void                   // Nettoie la mémoire
hasCvFile(): boolean                  // Vérifie la présence
```

## API Backend

### Endpoint de soumission

**POST** `/api/profiles/employee/fill`

**Body (FillProfileRequestDto):**
```json
{
  "phone": "string",
  "birthDate": "string (ISO 8601)",
  "yearsOfExperience": "number",
  "diploma": "string",
  "skills": "string",
  "background": "string (optional)",
  "motivations": "string (optional)",
  "strengths": "string (optional)",
  "expectations": "string (optional)"
}
```

**Response (FillProfileResponseDto):**
```json
{
  "success": true,
  "profileId": "string",
  "message": "string"
}
```

### Endpoint d'upload CV

**POST** `/api/profiles/employee/cv`

**Body:** FormData avec le fichier CV

**Response:**
```json
{
  "cvUrl": "string"
}
```

## Workflow de soumission

Le workflow complet (`submitProfileWorkflow`) gère:

1. **Upload du CV** (si présent)
   - Appel API avec FormData
   - Récupération de l'URL du CV
   - Continue même en cas d'échec (CV optionnel)

2. **Soumission du profil**
   - Transformation des données en DTO
   - Appel API avec JSON
   - Gestion des erreurs

3. **Nettoyage**
   - Suppression des données localStorage
   - Nettoyage du cache mémoire CV
   - Redirection vers le dashboard

## Fonctions utilitaires

### Sauvegarde et récupération

```typescript
// Sauvegarder une étape
saveStepData('step1', { phone: '...', birthDate: '...' });

// Récupérer une étape
const step1Data = getStepData('step1');

// Récupérer toutes les données
const allData = getStoredProfileData();

// Nettoyer
clearStoredProfileData();
```

### Validations

```typescript
// Valider étape 1
const { isValid, errors } = validateStep1(step1Data);

// Valider étape 2
const { isValid, errors } = validateStep2(step2Data);

// Vérifier si le profil est complet (étapes 1 et 2)
const complete = isProfileComplete(profileData);
```

## Navigation

Le système permet une navigation fluide:

- **Suivant**: Sauvegarde automatique et passage à l'étape suivante
- **Retour**: Retour à l'étape précédente, données préservées
- **Modification depuis récapitulatif**: Retour direct à l'étape concernée
- **Rechargement de page**: Les données sont restaurées depuis localStorage

## Gestion des erreurs

### Erreurs de validation

Affichées directement sous les champs avec messages explicites.

### Erreurs API

Messages contextuels selon le type d'erreur:
- **401**: "Votre session a expiré. Veuillez vous reconnecter."
- **400**: Message d'erreur de validation du backend
- **Autre**: Message générique avec invitation à réessayer

### Protection des données

- Si aucune donnée n'est trouvée à l'étape 4, redirection automatique vers l'étape 1
- Validation côté client avant soumission API
- Gestion gracieuse de l'échec d'upload CV (optionnel)

## Design System

Le système utilise les classes CSS du design system:

- `.sous-titre`: Titres de sections (Changa One, 32px)
- `.texte-normal`: Texte standard (Barlow, 16px)
- Composants shadcn/ui: `Button`, `Input`, `Textarea`, `Card`
- Icons Lucide React pour les indicateurs visuels

## Tests recommandés

1. **Navigation complète**: Remplir toutes les étapes du début à la fin
2. **Navigation retour**: Revenir en arrière et modifier des données
3. **Upload CV**: Tester avec différents formats et tailles
4. **Étape 3 optionnelle**: Tester avec et sans remplissage
5. **Rechargement de page**: Vérifier la persistance des données
6. **Modification depuis récapitulatif**: Tester le retour à chaque étape
7. **Erreurs de validation**: Tester tous les cas de validation
8. **Erreurs API**: Simuler des échecs backend

## Améliorations futures

- [ ] Ajout de tests unitaires avec Jest/React Testing Library
- [ ] Ajout de tests e2e avec Playwright
- [ ] Internationalisation (i18n) des messages d'erreur
- [ ] Analytics pour suivre les taux d'abandon par étape
- [ ] Auto-save avec debounce pour éviter les pertes de données
- [ ] Indicateur de progression visuel (barre de progression)
- [ ] Prévisualisation du profil avant soumission
- [ ] Support du drag & drop pour l'upload CV
