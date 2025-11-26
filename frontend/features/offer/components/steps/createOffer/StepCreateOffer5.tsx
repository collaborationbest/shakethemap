// components/forms/steps/StepCreateOffer5.tsx
"use client";

import type { z } from "zod";
import { BooleanField } from "@/components/forms/fields/BooleanField";
import { MultiChoiceField } from "@/components/forms/fields/MultiChoiceField";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";

interface StepCreateOffer5Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const StepCreateOffer5 = (props: StepCreateOffer5Props) => {
  const { values, errors, onChange, t } = props;
  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step5.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step5.description")}</p>
      </div>

      {/* Qualifications */}
      <TextAreaField
        name="qualifications"
        label={t("qualifications.label")}
        value={values.qualifications || ""}
        error={errors.qualifications}
        placeholder={t("qualifications.placeholder")}
        rows={3}
        type="offer"
        onChange={(value: string) => onChange("qualifications", value)}
      />

      {/* Certifications */}
      <TextAreaField
        name="certifications"
        label={t("certifications.label")}
        value={values.certifications || ""}
        error={errors.certifications}
        placeholder={t("certifications.placeholder")}
        rows={3}
        type="offer"
        onChange={(value: string) => onChange("certifications", value)}
      />

      {/* Formation */}
      <TextAreaField
        name="training"
        label={t("training.label")}
        value={values.training || ""}
        error={errors.training}
        placeholder={t("training.placeholder")}
        rows={3}
        type="offer"
        onChange={(value: string) => onChange("training", value)}
      />

      {/* Véhicule requis */}
      <BooleanField
        name="vehicleRequired"
        label={t("vehicleRequired.label")}
        value={values.vehicleRequired}
        error={errors.vehicleRequired}
        variant="checkbox"
        onChange={(value: boolean) => onChange("vehicleRequired", value)}
      />

      {/* Licenses */}
      <MultiChoiceField
        name="licenses"
        label={t("licenses.label")}
        value={values.licenses || []}
        error={errors.licenses}
        options={[
          { value: "CAR", label: t("licenses.options.CAR") },
          { value: "TRUCK", label: t("licenses.options.TRUCK") },
          { value: "MOTORCYCLE", label: t("licenses.options.MOTORCYCLE") },
          { value: "OTHER", label: t("licenses.options.OTHER") },
        ]}
        onChange={(value: string[]) => onChange("licenses", value)}
      />
    </div>
  );
};
