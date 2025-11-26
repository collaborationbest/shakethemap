// components/forms/steps/StepCreateOffer2.tsx
"use client";

import type { z } from "zod";
import { TextField } from "@/components/forms/fields/TextField";

interface StepCreateOffer2Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const StepCreateOffer2 = (props: StepCreateOffer2Props) => {
  const { values, errors, onChange, t } = props;
  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step2.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step2.description")}</p>
      </div>

      {/* Informations du recruteur */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TextField
          name="recruiterFirstName"
          label={t("recruiterFirstName.label")}
          value={values.recruiterFirstName || ""}
          error={errors.recruiterFirstName}
          required
          placeholder={t("recruiterFirstName.placeholder")}
          onChange={(value: string) => onChange("recruiterFirstName", value)}
        />

        <TextField
          name="recruiterLastName"
          label={t("recruiterLastName.label")}
          value={values.recruiterLastName || ""}
          error={errors.recruiterLastName}
          required
          placeholder={t("recruiterLastName.placeholder")}
          onChange={(value: string) => onChange("recruiterLastName", value)}
        />
      </div>

      <TextField
        name="contactRecruiterTitle"
        label={t("contactRecruiterTitle.label")}
        value={values.contactRecruiterTitle || ""}
        error={errors.contactRecruiterTitle}
        required
        placeholder={t("contactRecruiterTitle.placeholder")}
        onChange={(value: string) => onChange("contactRecruiterTitle", value)}
      />

      <TextField
        name="recruiterPhone"
        label={t("recruiterPhone.label")}
        type="tel"
        value={values.recruiterPhone || ""}
        error={errors.recruiterPhone}
        required
        placeholder={t("recruiterPhone.placeholder")}
        onChange={(value: string) => onChange("recruiterPhone", value)}
      />
    </div>
  );
};
