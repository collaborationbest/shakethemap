// components/forms/steps/Step2CompleteProfileEmployee2.tsx
"use client";

import { useEffect } from "react";
import type { z } from "zod";
import { FileField } from "@/components/forms/fields/FileField";
import { NumberField } from "@/components/forms/fields/NumberField";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";
import { TextField } from "@/components/forms/fields/TextField";

interface Step2CompleteProfileEmployee2Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const Step2CompleteProfileEmployee2 = (props: Step2CompleteProfileEmployee2Props) => {
  const { values, errors, onChange, t } = props;

  useEffect(() => {
    if (!values.yearsOfExperience) {
      onChange("yearsOfExperience", 1);
    }
  }, [values.yearsOfExperience, onChange]);

  return (
    <div className="space-y-6 px-6">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step2.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step2.description")}</p>
      </div>

      {/* years (years) */}
      <NumberField
        name="yearsOfExperience"
        label={t("yearsOfExperience.label")}
        value={values.yearsOfExperience}
        error={errors.yearsOfExperience}
        required
        min={1}
        max={60}
        onChange={(value) => onChange("yearsOfExperience", value)}
      />

      {/* Diploma */}
      <TextField
        name="diploma"
        label={t("diploma.label")}
        value={values.diploma || ""}
        error={errors.diploma}
        required
        placeholder={t("diploma.placeholder")}
        onChange={(value: string) => onChange("diploma", value)}
      />

      {/* Skills */}
      <div className="flex flex-col gap-1">
        <TextAreaField
          type="profile"
          name="skills"
          error={errors.skills}
          label={t("skills.label")}
          required
          placeholder={t("skills.placeholder")}
          value={values.skills || ""}
          onChange={(value: string) => onChange("skills", value)}
          className="min-h-[120px] resize-none"
        />
      </div>

      {/* CV (optional) */}
      <div className="border-gray-200 border-t pt-6 dark:border-gray-700">
        <FileField
          name="cvUrl"
          label={t("cv.label")}
          value={values.cvUrl || null}
          error={errors.cvUrl}
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          helpText={t("cv.help")}
          onChange={(file: File | null) => {
            onChange("cv", file);
            onChange("cvUrl", file?.name || "");
          }}
        />
      </div>
    </div>
  );
};
