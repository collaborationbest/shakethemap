# Backend - Endpoints de Remplissage de Profil

## Endpoints Ajoutés

### 1. Upload de CV
**POST** `/api/profiles/employee/cv`

**Description:** Upload du fichier CV (optionnel) pour le profil employé.

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Body (FormData):**
- `cv`: File (PDF, DOC, DOCX, max 5MB)

**Response:**
```typescript
{
  data: {
    cvUrl: string  // URL du fichier uploadé, ex: "/uploads/cv/abc-123.pdf"
  },
  meta: {
    correlationId: string,
    version: "v1"
  }
}
```

**Validations:**
- Types de fichiers acceptés: PDF, DOC, DOCX
- Taille maximale: 5MB
- Répertoire de destination: `./uploads/cv/`

**Erreurs possibles:**
- `400 Bad Request`: Fichier non fourni ou type invalide
- `401 Unauthorized`: Token invalide ou expiré
- `403 Forbidden`: Utilisateur non-employé

---

### 2. Soumission du Profil Complet
**POST** `/api/profiles/employee/fill`

**Description:** Soumet toutes les données du profil collectées en 4 étapes.

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: application/json`

**Body (FillProfileDto):**
```typescript
{
  // Étape 1: Coordonnées (obligatoire)
  phone: string,              // min 10, max 20 caractères
  birthDate: string,          // Format ISO 8601 (YYYY-MM-DD)

  // Étape 2: Expérience (obligatoire)
  yearsOfExperience: number,  // 0-60
  diploma: string,            // min 2 caractères
  skills: string,             // min 10 caractères

  // Étape 3: Infos complémentaires (optionnel)
  background?: string,
  motivations?: string,
  strengths?: string,
  expectations?: string
}
```

**Response:**
```typescript
{
  data: {
    success: boolean,
    profileId: string,
    message: string
  },
  meta: {
    correlationId: string,
    version: "v1"
  }
}
```

**Erreurs possibles:**
- `400 Bad Request`: Validation échouée (champs manquants ou invalides)
- `401 Unauthorized`: Token invalide ou expiré
- `403 Forbidden`: Utilisateur non-employé

---

## Fichiers Modifiés/Créés

### Controller
**`backend/src/profiles/profiles.controller.ts`**

**Ajouts:**
1. Configuration Multer pour CV (`CV_UPLOAD_CONFIG`)
2. Endpoint `POST /profiles/employee/cv` - Upload CV
3. Endpoint `POST /profiles/employee/fill` - Soumission profil
4. Imports des nouveaux DTOs

### DTOs
**`backend/src/profiles/dtos/fill-profile.dto.ts`** (nouveau fichier)

**Contient:**
- `FillProfileDto` - DTO d'entrée avec validation Zod
- `FillProfileResponseDto` - DTO de réponse
- `UploadCvResponseDto` - DTO de réponse pour l'upload CV
- Schémas Zod pour validation

### Répertoires
**`backend/uploads/cv/`** (créé)
- Répertoire pour stocker les fichiers CV uploadés
- Contient `.gitkeep` pour versioning Git

---

## TODO: Implémentation Service

La logique métier doit être implémentée dans `ProfilesService`:

### Méthode à créer: `fillEmployeeProfile()`

**Signature:**
```typescript
async fillEmployeeProfile(
  userId: string,
  dto: FillProfileDto
): Promise<FillProfileResponseDto>
```

**Logique à implémenter:**

1. **Mettre à jour les informations utilisateur** (Table `users`)
   ```typescript
   await this.userRepository.update(userId, {
     phone: dto.phone,
     birthDate: new Date(dto.birthDate)
   });
   ```

2. **Créer ou mettre à jour le profil employé** (Table `employee_profiles`)
   ```typescript
   const profile = await this.employeeProfileRepository.findOne({
     where: { user: { id: userId } }
   });

   if (profile) {
     // Mise à jour
     profile.yearsOfExperience = dto.yearsOfExperience;
     profile.diploma = dto.diploma;
     profile.skills = dto.skills;
     profile.background = dto.background;
     profile.motivations = dto.motivations;
     profile.strengths = dto.strengths;
     profile.expectations = dto.expectations;
     await this.employeeProfileRepository.save(profile);
   } else {
     // Création
     const newProfile = this.employeeProfileRepository.create({
       user: { id: userId },
       yearsOfExperience: dto.yearsOfExperience,
       diploma: dto.diploma,
       skills: dto.skills,
       background: dto.background,
       motivations: dto.motivations,
       strengths: dto.strengths,
       expectations: dto.expectations,
     });
     await this.employeeProfileRepository.save(newProfile);
   }
   ```

3. **Retourner la réponse**
   ```typescript
   return {
     success: true,
     profileId: profile.id,
     message: 'Profile completed successfully'
   };
   ```

### Vérifications nécessaires

- [ ] Vérifier que l'utilisateur existe
- [ ] Valider le format de la date de naissance
- [ ] Calculer l'âge (doit être >= 16 ans)
- [ ] Vérifier que le profil employé n'est pas déjà complet (optionnel)
- [ ] Logger les actions avec correlationId
- [ ] Gérer les erreurs (utilisateur non trouvé, échec de sauvegarde, etc.)

---

## Structure de Base de Données Attendue

### Table: `employee_profiles`

**Colonnes à ajouter/vérifier:**
```sql
-- Étape 2
yearsOfExperience INT,
diploma VARCHAR(255),
skills TEXT,

-- Étape 3 (optionnels)
background TEXT,
motivations TEXT,
strengths TEXT,
expectations TEXT,

-- Métadonnées
cvUrl VARCHAR(255),  -- URL du CV uploadé
```

### Table: `users`

**Colonnes à ajouter/vérifier:**
```sql
phone VARCHAR(20),
birthDate DATE
```

---

## Tests Recommandés

### Tests Unitaires (à créer)

**`profiles.controller.spec.ts`:**
- Test de l'upload CV avec fichier valide
- Test de l'upload CV avec type invalide
- Test de l'upload CV avec fichier trop volumineux
- Test de soumission profil avec données valides
- Test de soumission profil avec données invalides
- Test des guards (JwtAuthGuard, rôle employé)

**`profiles.service.spec.ts`:**
- Test de création de profil
- Test de mise à jour de profil existant
- Test de validation des données
- Test de gestion des erreurs

### Tests d'Intégration (e2e)

**`profiles.e2e-spec.ts`:**
- Workflow complet: Upload CV + Soumission profil
- Test avec utilisateur non-employé (doit échouer)
- Test sans authentification (doit échouer)
- Test de validation des données

---

## Configuration Supplémentaire

### Variables d'Environnement

Aucune variable d'environnement supplémentaire requise.

### Permissions de Dossiers

Assurez-vous que le serveur a les permissions d'écriture sur:
- `./uploads/cv/`
- `./uploads/profiles/` (existant)

```bash
chmod 755 uploads/cv
```

### Servir les Fichiers Statiques

Dans `main.ts`, vérifiez que les fichiers statiques sont servis:

```typescript
app.useStaticAssets(join(__dirname, '..', 'uploads'), {
  prefix: '/uploads/',
});
```

---

## Sécurité

### Protection XSS
- Les fichiers sont stockés avec des noms UUID
- Validation stricte des types MIME
- Taille maximale limitée à 5MB

### Protection CSRF
- Les endpoints utilisent JWT (stateless)
- Pas de session cookie nécessaire

### Validation
- Validation Zod côté backend
- Validation supplémentaire dans le service

---

## Monitoring et Logs

Tous les endpoints loggent:
- L'ID utilisateur
- Le correlationId pour traçabilité
- Les erreurs avec stack trace

Exemple de log:
```
[abc-123-def] POST /profiles/employee/fill - User: user-456
[abc-123-def] CV uploaded successfully: uuid-789.pdf
```

---

## Prochaines Étapes

1. **Implémenter** `ProfilesService.fillEmployeeProfile()`
2. **Vérifier/Modifier** le schéma de base de données (employee_profiles, users)
3. **Créer** les migrations TypeORM si nécessaire
4. **Écrire** les tests unitaires et e2e
5. **Tester** l'intégration frontend-backend
6. **Configurer** le serving des fichiers statiques
7. **Déployer** et tester en staging

---

## Documentation API

Les endpoints sont automatiquement documentés si vous utilisez Swagger/OpenAPI.

Pour générer la documentation automatique:
```bash
npm run build
# La documentation sera disponible sur /api/docs
```
