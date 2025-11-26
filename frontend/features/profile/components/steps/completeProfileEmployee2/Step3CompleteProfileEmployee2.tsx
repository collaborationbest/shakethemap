// components/forms/steps/Step3CompleteProfileEmployee2.tsx
"use client";

import type { z } from "zod";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";

interface Step3CompleteProfileEmployee2Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const Step3CompleteProfileEmployee2 = (props: Step3CompleteProfileEmployee2Props) => {
  const { values, errors, onChange, t } = props;

  return (
    <div className="space-y-6 px-6">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step3.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step3.description")}</p>
      </div>

      {/* Background */}
      <TextAreaField
        type="profile"
        name="background"
        label={t("background.label")}
        value={values.background || ""}
        error={errors.background}
        placeholder={t("background.placeholder")}
        onChange={(value: string) => onChange("background", value)}
        rows={6}
      />

      {/* Motivations */}
      <TextAreaField
        type="profile"
        name="motivations"
        label={t("motivations.label")}
        value={values.motivations || ""}
        error={errors.motivations}
        placeholder={t("motivations.placeholder")}
        onChange={(value: string) => onChange("motivations", value)}
        rows={5}
      />

      {/* Strengths */}
      <TextAreaField
        type="profile"
        name="strengths"
        label={t("strengths.label")}
        value={values.strengths || ""}
        error={errors.strengths}
        placeholder={t("strengths.placeholder")}
        onChange={(value: string) => onChange("strengths", value)}
        rows={5}
      />

      {/* Expectations */}
      <TextAreaField
        type="profile"
        name="expectations"
        label={t("expectations.label")}
        value={values.expectations || ""}
        error={errors.expectations}
        placeholder={t("expectations.placeholder")}
        onChange={(value: string) => onChange("expectations", value)}
        rows={5}
      />
    </div>
  );
};
