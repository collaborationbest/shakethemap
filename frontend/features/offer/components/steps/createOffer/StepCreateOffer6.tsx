// components/forms/steps/StepCreateOffer6.tsx
"use client";

import type { z } from "zod";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";
import { SelectField } from "../../../../../components/forms/fields/SelectField";

interface StepCreateOffer6Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  t: (key: string) => string;
  onChange: (field: string, value: any) => void;
}

export const StepCreateOffer6 = (props: StepCreateOffer6Props) => {
  const { values, errors, onChange, t } = props;
  // Options communes pour les niveaux de langue
  const languageLevelOptions = [
    { value: "A", label: t("languageLevelOptions.A") },
    { value: "B", label: t("languageLevelOptions.B") },
    { value: "C", label: t("languageLevelOptions.C") },
    { value: "NA", label: t("languageLevelOptions.NA") },
  ];

  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step6.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step6.description")}</p>
      </div>

      {/* Luxembourgish */}
      <SelectField
        name="luxembourgishLevel"
        label={t("luxembourgishLevel.label")}
        value={values.luxembourgishLevel || ""}
        error={errors.luxembourgishLevel}
        options={languageLevelOptions}
        onChange={(value: string) => onChange("luxembourgishLevel", value)}
      />

      {/* German */}
      <SelectField
        name="germanLevel   "
        label={t("germanLevel.label")}
        value={values.germanLevel || ""}
        error={errors.germanLevel}
        options={languageLevelOptions}
        onChange={(value: string) => onChange("germanLevel", value)}
      />

      {/* French */}
      <SelectField
        name="frenchLevel"
        label={t("frenchLevel.label")}
        value={values.frenchLevel || ""}
        error={errors.frenchLevel}
        options={languageLevelOptions}
        onChange={(value: string) => onChange("frenchLevel", value)}
      />

      {/* English */}
      <SelectField
        name="englishLevel"
        label={t("englishLevel.label")}
        value={values.englishLevel || ""}
        error={errors.englishLevel}
        options={languageLevelOptions}
        onChange={(value: string) => onChange("englishLevel", value)}
      />

      {/* Other languages */}
      <TextAreaField
        type="offer"
        name="otherLanguages"
        label={t("otherLanguages.label")}
        value={values.otherLanguages || ""}
        error={errors.otherLanguages}
        placeholder={t("otherLanguages.placeholder")}
        rows={3}
        onChange={(value: string) => onChange("otherLanguages", value)}
      />
    </div>
  );
};
