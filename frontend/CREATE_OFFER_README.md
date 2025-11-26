# Formulaire de création d'offre - Documentation

## Vue d'ensemble

Le formulaire de création d'offre est un processus multi-étapes (7 étapes) permettant aux recruteurs de publier une offre d'emploi complète.

## Structure des fichiers

```
frontend/components/recruiter/
├── CreateOfferForm.tsx                    # Composant principal
└── create-offer/
    ├── types.ts                          # Types et énums
    ├── Step1CompanyInfo.tsx              # Étape 1: Informations entreprise
    ├── Step2RecruiterContact.tsx         # Étape 2: Contact recruteur
    ├── Step3Description.tsx              # Étape 3: Description du poste
    ├── Step4Conditions.tsx               # Étape 4: Conditions
    ├── Step5Skills.tsx                   # Étape 5: Compétences
    ├── Step6Languages.tsx                # Étape 6: Langues
    └── Step7Confirmation.tsx             # Étape 7: Confirmation/Aperçu
```

## Les 7 étapes

### Étape 1: Informations entreprise
**Champs obligatoires:**
- Nom de l'employeur
- Adresse
- Code postal
- Ville
- Pays

**Champs optionnels:**
- N° de matricule
- Site web
- Logo (upload image)

### Étape 2: Contact recruteur
**Champs obligatoires:**
- Titre (ex: Responsable RH)
- Prénom
- Nom
- Téléphone

### Étape 3: Description du poste
**Champs obligatoires:**
- Intitulé du poste
- Nombre de postes (min: 1)
- Description détaillée (textarea)

### Étape 4: Conditions
**Champs obligatoires:**
- Expérience requise (menu déroulant):
  - Moins d'un an
  - 1-3 ans
  - 3-5 ans
  - 5-10 ans
  - Plus de 10 ans
- Date de mission:
  - Immédiat
  - Date précise (avec sélection de date)
- Type de contrat (menu déroulant):
  - CDI
  - CDD
  - Intérim
- Lieu de travail
- Temps de travail (menu déroulant):
  - Temps plein
  - Temps partiel
  - Mission à définir

**Champs conditionnels:**
- Heures par semaine (si temps plein ou partiel, 1-48h)

**Champs optionnels:**
- Remplacement congé parental (checkbox)
- Remarques (textarea)

### Étape 5: Compétences
**Tous les champs sont optionnels:**
- Qualifications (textarea)
- Certifications (textarea)
- Formations (textarea)
- Permis requis (checkboxes multiples):
  - Moto
  - Auto
  - Camion
  - Autres
- Véhicule obligatoire (checkbox)

### Étape 6: Langues
**Niveaux disponibles:** N/A, A, B, C

**Langues principales (menu déroulant):**
- Luxembourgeois
- Allemand
- Français
- Anglais

**Champ optionnel:**
- Autres langues (textarea libre)

### Étape 7: Confirmation
- Affiche un récapitulatif de toutes les informations
- Boutons "Modifier" pour chaque section permettant de revenir à l'étape correspondante
- Bouton final "Publier l'offre"

## Types et Énums

### ExperienceLevel
```typescript
enum ExperienceLevel {
  LESS_THAN_ONE_YEAR = "LESS_THAN_ONE_YEAR",
  ONE_TO_THREE_YEARS = "ONE_TO_THREE_YEARS",
  THREE_TO_FIVE_YEARS = "THREE_TO_FIVE_YEARS",
  FIVE_TO_TEN_YEARS = "FIVE_TO_TEN_YEARS",
  MORE_THAN_TEN_YEARS = "MORE_THAN_TEN_YEARS",
}
```

### ContractType
```typescript
enum ContractType {
  CDI = "CDI",
  CDD = "CDD",
  INTERIM = "INTERIM",
}
```

### MissionStartType
```typescript
enum MissionStartType {
  IMMEDIATE = "IMMEDIATE",
  SPECIFIC_DATE = "SPECIFIC_DATE",
}
```

### WorkTimeType
```typescript
enum WorkTimeType {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  TO_BE_DEFINED = "TO_BE_DEFINED",
}
```

### LicenseType
```typescript
enum LicenseType {
  MOTO = "MOTO",
  AUTO = "AUTO",
  TRUCK = "TRUCK",
  OTHER = "OTHER",
}
```

### LanguageLevel
```typescript
enum LanguageLevel {
  NA = "NA",
  A = "A",
  B = "B",
  C = "C",
}
```

## Interface principale

```typescript
interface CreateOfferFormData {
  // Step 1: Informations entreprise
  companyName: string;
  registrationNumber?: string;
  address: string;
  postalCode: string;
  city: string;
  country: string;
  website?: string;
  logo?: File;

  // Step 2: Contact recruteur
  recruiterTitle: string;
  recruiterFirstName: string;
  recruiterLastName: string;
  recruiterPhone: string;

  // Step 3: Description poste
  title: string;
  numberOfPositions: number;
  description: string;

  // Step 4: Conditions
  experienceRequired: ExperienceLevel;
  missionStartType: MissionStartType;
  missionStartDate?: string;
  contractType: ContractType;
  parentalLeaveReplacement: boolean;
  workLocation: string;
  workTimeType: WorkTimeType;
  hoursPerWeek?: number;
  remarks?: string;

  // Step 5: Compétences
  qualifications?: string;
  certifications?: string;
  training?: string;
  licenses: LicenseType[];
  vehicleRequired: boolean;

  // Step 6: Langues
  luxembourgishLevel: LanguageLevel;
  germanLevel: LanguageLevel;
  frenchLevel: LanguageLevel;
  englishLevel: LanguageLevel;
  otherLanguages?: string;
}
```

## Fonctionnalités

### Navigation
- **Suivant →** : Passe à l'étape suivante (validation automatique des champs requis)
- **← Retour** : Revient à l'étape précédente (données conservées)
- **Modifier** (étape 7) : Permet de revenir à une étape spécifique depuis la confirmation

### Indicateur de progression
- 7 cercles numérotés
- Couleur bleue pour l'étape actuelle
- Couleur verte avec ✓ pour les étapes complétées
- Gris pour les étapes à venir
- Lignes de connexion entre les étapes
- Titre de l'étape affiché sous chaque cercle (desktop)
- Titre de l'étape actuelle affiché en mobile

### Validation
- Validation automatique des champs requis
- Messages d'erreur sous les champs invalides
- Validation des types (email, numéro, date)
- Validation des min/max (heures par semaine, nombre de postes)

### UX/UI
- Scroll automatique en haut de page à chaque changement d'étape
- Design responsive (mobile, tablette, desktop)
- Indicateur "Étape X sur 7"
- Bouton de soumission désactivé pendant le chargement
- Messages d'erreur clairs

## Utilisation

```tsx
import { CreateOfferForm } from "@/components/recruiter/CreateOfferForm";

export default function CreateOfferPage() {
  return <CreateOfferForm />;
}
```

## TODO Backend

### Endpoint à créer
```typescript
POST /api/offers/create
Body: CreateOfferFormData
Response: { offerId: string, success: boolean }
```

### Modifications nécessaires
1. Créer le DTO backend correspondant à `CreateOfferFormData`
2. Implémenter la validation Zod côté backend
3. Gérer l'upload du logo (Multer)
4. Stocker les données dans la base de données
5. Retourner l'ID de l'offre créée

### Structure de base de données suggérée

```sql
CREATE TABLE offers (
  id VARCHAR(36) PRIMARY KEY,
  pro_profile_id VARCHAR(36) NOT NULL,

  -- Company info
  company_name VARCHAR(255) NOT NULL,
  registration_number VARCHAR(100),
  address TEXT NOT NULL,
  postal_code VARCHAR(20) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  website VARCHAR(255),
  logo_url VARCHAR(255),

  -- Recruiter contact
  recruiter_title VARCHAR(100) NOT NULL,
  recruiter_first_name VARCHAR(100) NOT NULL,
  recruiter_last_name VARCHAR(100) NOT NULL,
  recruiter_phone VARCHAR(20) NOT NULL,

  -- Job description
  job_title VARCHAR(255) NOT NULL,
  number_of_positions INT NOT NULL,
  job_description TEXT NOT NULL,

  -- Conditions
  experience_required ENUM(...) NOT NULL,
  mission_start_type ENUM(...) NOT NULL,
  mission_start_date DATE,
  contract_type ENUM(...) NOT NULL,
  parental_leave_replacement BOOLEAN DEFAULT FALSE,
  work_location VARCHAR(255) NOT NULL,
  work_time_type ENUM(...) NOT NULL,
  hours_per_week INT,
  remarks TEXT,

  -- Skills
  qualifications TEXT,
  certifications TEXT,
  training TEXT,
  licenses JSON,
  vehicle_required BOOLEAN DEFAULT FALSE,

  -- Languages
  luxembourgish_level ENUM('NA', 'A', 'B', 'C') DEFAULT 'NA',
  german_level ENUM('NA', 'A', 'B', 'C') DEFAULT 'NA',
  french_level ENUM('NA', 'A', 'B', 'C') DEFAULT 'NA',
  english_level ENUM('NA', 'A', 'B', 'C') DEFAULT 'NA',
  other_languages TEXT,

  -- Metadata
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  status ENUM('draft', 'published', 'closed') DEFAULT 'published',

  FOREIGN KEY (pro_profile_id) REFERENCES pro_profiles(id) ON DELETE CASCADE
);
```

## Points d'entrée

L'accès au formulaire doit être disponible depuis :
1. **Après création de profil pro** : Redirection automatique vers `/r/create-offer`
2. **Bouton Home (si connecté)** : Lien vers `/r/create-offer`
3. **Dashboard employeur** : Bouton "Créer une offre" → `/r/create-offer`

## Notes importantes

- Les données sont conservées lors de la navigation entre les étapes (React Hook Form state)
- Les données ne sont PAS persistées en localStorage (contrairement au formulaire employee profile)
- La validation se fait à chaque étape avant de pouvoir continuer
- L'upload du logo se fait via le champ File, l'envoi se fera avec FormData
- Les enums doivent correspondre exactement entre frontend et backend
