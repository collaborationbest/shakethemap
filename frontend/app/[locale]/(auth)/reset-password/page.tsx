"use client";
import { useTranslations } from "next-intl";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { FormProvider } from "@/contexts/FormContext";
import { resetPassword } from "@/features/auth/api/auth";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { resetPasswordConfig } from "@/features/auth/config/resetPasswordConfig";
import type { ResetPasswordRequest } from "@/features/auth/types";
import { useForm } from "@/hooks/useForm";

export default function Page() {
  const t = useTranslations(resetPasswordConfig.translation);
  return (
    <FormProvider config={resetPasswordConfig}>
      <FormLayout config={resetPasswordConfig} t={t}>
        <ResetPasswordFormWrapper t={t} />
      </FormLayout>
    </FormProvider>
  );
}

const ResetPasswordFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();

  const handleSubmit = async (values: Record<string, unknown>) => {
    await resetPassword(values as unknown as ResetPasswordRequest);
  };

  return (
    <ResetPasswordForm
      values={values}
      errors={errors}
      setFieldValue={setFieldValue}
      onSubmit={() => submitForm(handleSubmit)}
      isSubmitting={isSubmitting}
      t={t}
    />
  );
};
