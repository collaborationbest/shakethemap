// app/forms/create-offer/page.tsx - COMPLÈTE
"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { MultiStepLayout } from "@/components/forms/layouts/MultiStepLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FormProvider } from "@/contexts/FormContext";
import { CreateOfferForm } from "@/features/offer/components/CreateOfferForm";
import { createOfferConfig } from "@/features/offer/config/createOfferConfig";
import { offerService } from "@/features/offer/services/offerService";
import type { OfferCreation } from "@/features/offer/types/offer-creation";
import { transformOfferToFormValues } from "@/features/offer/utils";

export default function CreateOfferPage() {
  const _t = useTranslations(createOfferConfig.translation);
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    async function loadOffer() {
      try {
        const offer = await offerService.getLastOffer();

        // Si l'offre est null ou undefined, on utilise des valeurs vides
        if (!offer) {
          console.log("No previous offer found, starting with empty form");
          setInitialValues({});
        } else {
          const formValues = transformOfferToFormValues(offer);
          setInitialValues(formValues);
        }
      } catch (err) {
        console.error("Error loading offer:", err);

        // Si c'est une erreur 404, c'est normal (pas d'offre précédente)
        // Pour un nouveau recruteur, on utilise des valeurs vides
        if (err && typeof err === "object" && "status" in err && err.status === 404) {
          console.log("No previous offer found (404), starting with empty form");
          setInitialValues({});
        } else {
          // Pour les autres erreurs, on affiche un message d'erreur
          setError("Erreur lors du chargement de l'offre");
        }
      } finally {
        setLoading(false);
      }
    }

    loadOffer();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <Card className="w-full max-w-4xl">
          <CardContent className="p-8">
            <div className="space-y-6">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-96" />
              <div className="space-y-4 pt-6">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
              <div className="flex gap-4 pt-6">
                <Skeleton className="h-12 w-32" />
                <Skeleton className="h-12 w-32" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // État d'erreur
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardContent className="space-y-4 p-8 text-center">
            <h1 className="font-bold text-2xl text-gray-900">Erreur</h1>
            <p className="text-gray-600">{error}</p>
            <Button onClick={() => router.push("/r/dashboard")}>Retour</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (data.companyLogo instanceof File) {
        const logoUrl = await offerService.uploadLogo(data.companyLogo);
        data.companyLogo = logoUrl;
      }
      await offerService.createOffer(data as unknown as OfferCreation);
      router.push("/r/dashboard");
    } catch (error) {
      console.error("Error creating offer:", error);
    }
  };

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
