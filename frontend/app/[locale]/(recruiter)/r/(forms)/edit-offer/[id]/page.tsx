// app/[locale]/(recruiter)/r/(forms)/edit-offer/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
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

export default function EditOfferPage() {
  const params = useParams();
  const router = useRouter();
  const _t = useTranslations(createOfferConfig.translation);
  const [initialValues, setInitialValues] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadOffer() {
      try {
        const offerId = params.id as string;
        const offer = await offerService.getOffer(offerId);
        const formValues = transformOfferToFormValues(offer);
        setInitialValues(formValues);
      } catch (err) {
        console.error("Error loading offer:", err);
        setError("Erreur lors du chargement de l'offre");
      } finally {
        setLoading(false);
      }
    }

    loadOffer();
  }, [params.id]);

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      const offerId = params.id as string;
      if (data.companyLogo instanceof File) {
        const logoUrl = await offerService.uploadLogo(data.companyLogo);
        data.companyLogo = logoUrl;
      }

      await offerService.updateOffer(offerId, data as unknown as OfferCreation);
      router.push("/r/offers");
    } catch (error) {
      console.error("Error updating offer:", error);
    }
  };

  // État de chargement avec skeletons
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
            <Button onClick={() => router.back()}>Retour</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Formulaire avec valeurs pré-remplies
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
