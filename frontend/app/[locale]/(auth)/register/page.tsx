"use client";
import { useTranslations } from "next-intl";
import { FormLayout } from "@/components/forms/layouts/FormLayout";
import { RegisterChoice } from "@/features/auth/components/RegisterChoice";
import { registerChoiceConfig } from "@/features/auth/config/registerChoiceConfig";

export default function Page() {
  const t = useTranslations(registerChoiceConfig.translation);
  return (
    <FormLayout config={registerChoiceConfig} t={t}>
      <RegisterChoice t={t} />
    </FormLayout>
  );
}
