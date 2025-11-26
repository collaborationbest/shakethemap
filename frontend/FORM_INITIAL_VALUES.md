# Guide : Pré-remplir un formulaire avec des valeurs initiales

Ce guide explique comment pré-remplir un formulaire (comme CreateOffer) avec des valeurs existantes, utile pour l'édition.

## 1. Passer des valeurs initiales au FormProvider

### Méthode A : Au démarrage du formulaire

```tsx
// app/(recruiter)/r/(forms)/edit-offer/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { MultiStepLayout } from "@/components/forms/layouts/MultiStepLayout";
import { FormProvider } from "@/contexts/FormContext";
import { CreateOfferForm } from "@/features/offer/components/CreateOfferForm";
import { createOfferConfig } from "@/features/offer/config/createOfferConfig";
import { offerService } from "@/features/offer/services/offerService";

export default function EditOfferPage() {
  const params = useParams();
  const [initialValues, setInitialValues] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOffer() {
      try {
        const offerId = params.id as string;
        const offer = await offerService.getOffer(offerId);

        // Transformer l'offre en format de formulaire
        setInitialValues({
          title: offer.title,
          description: offer.description,
          companyName: offer.companyName,
          companyAddress: offer.companyAddress,
          workLocation: offer.workLocation,
          contractType: offer.contractType,
          experienceRequired: offer.experienceRequired,
          // ... tous les autres champs
        });
      } catch (error) {
        console.error("Error loading offer:", error);
      } finally {
        setLoading(false);
      }
    }

    loadOffer();
  }, [params.id]);

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      const offerId = params.id as string;
      await offerService.updateOffer(offerId, data);
      // Redirection après succès
    } catch (error) {
      console.error("Error updating offer:", error);
    }
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <FormProvider config={createOfferConfig} initialValues={initialValues || {}}>
      <MultiStepLayout config={createOfferConfig} onSubmit={handleSubmit}>
        {({ currentStep, values, errors, t, setFieldValue }) => (
          <CreateOfferForm
            currentStep={currentStep}
            values={values}
            errors={errors}
            setFieldValue={setFieldValue}
            t={t}
          />
        )}
      </MultiStepLayout>
    </FormProvider>
  );
}
```

## 2. Réinitialiser le formulaire dynamiquement

### Méthode B : Utiliser resetForm pendant l'exécution

```tsx
// Exemple dans un composant qui utilise useForm
import { useForm } from "@/hooks/useForm";
import { useEffect } from "react";

function MyFormComponent() {
  const { values, resetForm, setFieldValue } = useForm();

  // Charger des données et remplir le formulaire
  useEffect(() => {
    async function loadData() {
      const data = await fetchSomeData();

      // Réinitialiser tout le formulaire
      resetForm({
        title: data.title,
        description: data.description,
        // ... autres champs
      });
    }

    loadData();
  }, []);

  // OU modifier un seul champ
  const handleLoadTemplate = async () => {
    const template = await fetchTemplate();
    setFieldValue("description", template.description);
  };

  return (
    <div>
      {/* Votre formulaire */}
    </div>
  );
}
```

## 3. Exemple complet pour CreateOffer en mode édition

```tsx
// features/offer/utils/transformOfferToFormValues.ts
import { OfferPublic } from "@/features/offer/types/offer-public";

export function transformOfferToFormValues(offer: OfferPublic): Record<string, any> {
  return {
    // Step 1 - Informations de base
    title: offer.title,
    description: offer.description,
    numberOfPositions: offer.numberOfPositions,

    // Step 2 - Informations entreprise
    companyName: offer.companyName,
    companyRegistrationNumber: offer.companyRegistrationNumber,
    companyWebsite: offer.companyWebsite,
    companyAddress: offer.companyAddress,

    // Step 3 - Localisation et contrat
    workLocation: offer.workLocation,
    contractType: offer.contractType,
    workTimeType: offer.workTimeType,
    hoursPerWeek: offer.hoursPerWeek,
    missionStartType: offer.missionStartType,
    missionStartDate: offer.missionStartDate,
    parentalLeaveReplacement: offer.parentalLeaveReplacement,

    // Step 4 - Expérience et qualifications
    experienceRequired: offer.experienceRequired,
    qualifications: offer.qualifications,
    training: offer.training,
    certifications: offer.certifications,

    // Step 5 - Permis et véhicule
    licenses: offer.licenses,
    vehicleRequired: offer.vehicleRequired,

    // Step 6 - Langues
    luxembourgishLevel: offer.luxembourgishLevel,
    germanLevel: offer.germanLevel,
    frenchLevel: offer.frenchLevel,
    englishLevel: offer.englishLevel,
    otherLanguages: offer.otherLanguages,

    // Remarques
    remarks: offer.remarks,
  };
}
```

```tsx
// app/(recruiter)/r/(forms)/edit-offer/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FormProvider } from "@/contexts/FormContext";
import { MultiStepLayout } from "@/components/forms/layouts/MultiStepLayout";
import { CreateOfferForm } from "@/features/offer/components/CreateOfferForm";
import { createOfferConfig } from "@/features/offer/config/createOfferConfig";
import { offerService } from "@/features/offer/services/offerService";
import { transformOfferToFormValues } from "@/features/offer/utils/transformOfferToFormValues";
import { useTranslations } from "next-intl";

export default function EditOfferPage() {
  const params = useParams();
  const t = useTranslations(createOfferConfig.translation);
  const [initialValues, setInitialValues] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOffer() {
      try {
        const offer = await offerService.getOffer(params.id as string);
        const formValues = transformOfferToFormValues(offer);
        setInitialValues(formValues);
      } catch (error) {
        console.error("Error loading offer:", error);
      } finally {
        setLoading(false);
      }
    }

    loadOffer();
  }, [params.id]);

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      await offerService.updateOffer(params.id as string, data);
      // router.push("/r/offers");
    } catch (error) {
      console.error("Error updating offer:", error);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div>Chargement de l'offre...</div>
    </div>;
  }

  return (
    <FormProvider config={createOfferConfig} initialValues={initialValues}>
      <MultiStepLayout config={createOfferConfig} onSubmit={handleSubmit}>
        {({ currentStep, values, errors, t, setFieldValue }) => (
          <CreateOfferForm
            currentStep={currentStep}
            values={values}
            errors={errors}
            setFieldValue={setFieldValue}
            t={t}
          />
        )}
      </MultiStepLayout>
    </FormProvider>
  );
}
```

## API

### FormProvider

**Props:**
- `config: FormConfig` - Configuration du formulaire (obligatoire)
- `initialValues?: Record<string, any>` - Valeurs initiales du formulaire (optionnel)
- `children: React.ReactNode` - Contenu du formulaire (obligatoire)

### useForm()

**Retourne:**
- `resetForm(newValues?: Record<string, any>)` - Réinitialise le formulaire avec de nouvelles valeurs
  - Sans argument : réinitialise avec des valeurs vides
  - Avec argument : réinitialise avec les valeurs fournies

## Notes importantes

1. **Format des valeurs** : Les valeurs doivent correspondre aux noms des champs définis dans votre configuration de formulaire
2. **Validation** : Les valeurs initiales ne sont PAS validées automatiquement au chargement
3. **Touched state** : Les champs avec des valeurs initiales ne sont pas marqués comme "touched" par défaut
4. **Step navigation** : Le formulaire démarre toujours à l'étape 0, même si vous fournissez des valeurs pour toutes les étapes
