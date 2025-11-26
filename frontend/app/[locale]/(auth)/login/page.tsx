// app/login/page.tsx (version simplifiée)
"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { FormProvider } from "@/contexts/FormContext";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { loginConfig } from "@/features/auth/config/loginConfig";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { LoginRequest } from "@/features/auth/types";
import { useForm } from "@/hooks/useForm";

export default function LoginPage() {
  const t = useTranslations(loginConfig.translation);

  return (
    <FormProvider config={loginConfig}>
      <FormLayout config={loginConfig} t={t}>
        <LoginFormWrapper t={t} />
      </FormLayout>
    </FormProvider>
  );
}

const LoginFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();
  const { login } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      console.log("login before", values);
      await login(values as unknown as LoginRequest);
      console.log("login after");
    } catch (error) {
      console.error("Erreur de connexion : ", error);
      // Afficher un message d'erreur générique traduit
      setApiError(t("error.generic"));
    }
  };

  return (
    <LoginForm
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
