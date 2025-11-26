// app/login/page.tsx (version simplifiée)
"use client";

import { useTranslations } from "next-intl";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { FormProvider } from "@/contexts/FormContext";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { forgotPasswordConfig } from "@/features/auth/config/forgotPasswordConfig";
import { useForm } from "@/hooks/useForm";

export default function ForgotPasswordPage() {
  const t = useTranslations(forgotPasswordConfig.translation);

  return (
    <FormProvider config={forgotPasswordConfig}>
      <FormLayout config={forgotPasswordConfig} t={t}>
        <ForgotPasswordFormWrapper t={t} />
      </FormLayout>
    </FormProvider>
  );
}

const ForgotPasswordFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();

  return (
    <ForgotPasswordForm
      values={values}
      errors={errors}
      setFieldValue={setFieldValue}
      submitForm={submitForm}
      isSubmitting={isSubmitting}
      t={t}
    />
  );
};
