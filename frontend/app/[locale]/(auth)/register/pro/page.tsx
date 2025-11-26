"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { FormProvider } from "@/contexts/FormContext";
import RegisterProForm from "@/features/auth/components/RegisterProForm";
import { registerProConfig } from "@/features/auth/config/registerProConfig";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { SignupProRequest } from "@/features/auth/types";
import { useForm } from "@/hooks/useForm";

export default function Page() {
  const t = useTranslations(registerProConfig.translation);
  return (
    <FormProvider config={registerProConfig}>
      <FormLayout config={registerProConfig} t={t}>
        <RegisterProFormWrapper t={t} />
      </FormLayout>
    </FormProvider>
  );
}

const RegisterProFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();
  const { registerWithEmailPro } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      await registerWithEmailPro(values as unknown as SignupProRequest);
    } catch (error: unknown) {
      console.error("Erreur d'inscription pro : ", error);
      const errorMessage =
        error instanceof Error ? error.message : "Une erreur est survenue lors de l'inscription";
      console.error("Erreur d'inscription pro : ", error);
      setApiError(errorMessage);
    }
  };
  return (
    <RegisterProForm
      values={values}
      errors={errors}
      setFieldValue={setFieldValue}
      onSubmit={() => submitForm(handleSubmit)}
      isSubmitting={isSubmitting}
      t={t}
      apiError={apiError}
    />
  );
};
