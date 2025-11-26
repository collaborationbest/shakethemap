// components/forms/steps/Step1CompleteProfileEmployee2.tsx
"use client";

import type { z } from "zod";
import { DateField } from "@/components/forms/fields/DateField";
import { TextField } from "@/components/forms/fields/TextField";

interface Step1CompleteProfileEmployee2Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const Step1CompleteProfileEmployee2 = (props: Step1CompleteProfileEmployee2Props) => {
  const { values, errors, onChange, t } = props;

  return (
    <div className="space-y-6 px-6">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step1.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step1.description")}</p>
      </div>

      {/* Phone */}
      <TextField
        name="phone"
        label={t("phone.label")}
        value={values.phone || ""}
        error={errors.phone}
        required
        placeholder={t("phone.placeholder")}
        onChange={(value: string) => onChange("phone", value)}
      />

      {/* Birth date */}
      <DateField
        name="birthDate"
        label={t("birthDate.label")}
        value={values.birthDate || ""}
        error={errors.birthDate}
        required
        onChange={(value: string) => onChange("birthDate", value)}
      />
    </div>
  );
};
