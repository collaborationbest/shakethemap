"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MultiStepLayout } from "@/components/forms/layouts/MultiStepLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FormProvider } from "@/contexts/FormContext";
import { uploadCVFile } from "@/features/profile/api/upload-cv";
import { CompleteProfileEmployee2Form } from "@/features/profile/components/CompleteProfileEmployee2Form";
import { completeProfileEmployee2Config } from "@/features/profile/config/completeProfileEmployee2Config";
import { useProfile } from "@/features/profile/hooks/useProfile";
import type { Profile } from "@/features/profile/types/profile";

export default function Page() {
  return <CompleteProfileEmployee2PageWrapper />;
}

const CompleteProfileEmployee2PageWrapper = () => {
  const { updateProfile, profile, loading } = useProfile();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const [initialValues, setInitialValues] = useState<Record<string, any>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && profile) {
      // Transform profile to form values
      const formValues = {
        phone: profile.phone || "",
        birthDate: profile.birthDate ? new Date(profile.birthDate).toISOString().split("T")[0] : "",
        yearsOfExperience: profile.yearsOfExperience || 0,
        diploma: profile.diploma || "",
        skills: profile.skills || "",
        cvUrl: profile.cvUrl || null,
        background: profile.background || "",
        motivations: profile.motivations || "",
        strengths: profile.strengths || "",
        expectations: profile.expectations || "",
      };
      setInitialValues(formValues);
    }
  }, [profile, loading]);

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      if (values.cv instanceof File) {
        const cvUrl = await uploadCVFile(values.cv);
        values.cvUrl = cvUrl;
      }
      // Remove null values - only send defined values
      const cleanedValues = Object.entries(values).reduce(
        (acc, [key, value]) => {
          if (value !== null && value !== undefined) {
            acc[key] = value;
          }
          return acc;
        },
        {} as Record<string, unknown>,
      );

      await updateProfile(cleanedValues as unknown as Profile);
      if (redirect) {
        router.push(`/offer/${redirect}?action=open-modal`);
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error completing employee profile 2:", error);
      setError("Erreur lors de la mise à jour du profil");
      return;
    }
  };

  // Loading state with skeletons - also wait for initialValues to be set
  if (loading || Object.keys(initialValues).length === 0) {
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

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardContent className="space-y-4 p-8 text-center">
            <h1 className="font-bold text-2xl text-gray-900">Erreur</h1>
            <p className="text-gray-600">{error}</p>
            <Button onClick={() => setError(null)}>Réessayer</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Form with pre-filled values
  return (
    <FormProvider config={completeProfileEmployee2Config} initialValues={initialValues}>
      <MultiStepLayout config={completeProfileEmployee2Config} onSubmit={handleSubmit}>
        {({ currentStep, values, errors, t, setFieldValue }) => (
          <CompleteProfileEmployee2Form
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
};
