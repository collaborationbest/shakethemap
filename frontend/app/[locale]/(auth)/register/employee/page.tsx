"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { FormProvider } from "@/contexts/FormContext";
import { RegisterEmployeeForm } from "@/features/auth/components/RegisterEmployeeForm";
import { registerEmployeeConfig } from "@/features/auth/config/registerEmployeeConfig";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { SignupEmployeeRequest } from "@/features/auth/types";
import { useForm } from "@/hooks/useForm";

export default function Page() {
  const t = useTranslations(registerEmployeeConfig.translation);
  return (
    <FormProvider config={registerEmployeeConfig}>
      <FormLayout config={registerEmployeeConfig} t={t}>
        <RegisterEmployeeFormWrapper t={t} />
      </FormLayout>
    </FormProvider>
  );
}

const RegisterEmployeeFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();
  const { registerWithEmail } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      await registerWithEmail(values as unknown as SignupEmployeeRequest);
      if (redirect) {
        router.push(`/complete-profile?redirect=${redirect}`);
      } else {
        router.push("/complete-profile");
      }
    } catch (error: unknown) {
      console.error("Erreur d'inscription employee : ", error);
      const errorMessage =
        error instanceof Error ? error.message : "Une erreur est survenue lors de l'inscription";
      console.error("Erreur d'inscription employee : ", error);
      setApiError(errorMessage);
    }
  };
  return (
    <RegisterEmployeeForm
      values={values}
      errors={errors}
      setFieldValue={setFieldValue}
      onSubmit={() => submitForm(handleSubmit)}
      isSubmitting={isSubmitting}
      apiError={apiError}
      t={t}
    />
  );
};
