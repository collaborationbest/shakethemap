// components/forms/steps/StepCreateOffer3.tsx
"use client";

import { useMessages } from "next-intl";
import type { z } from "zod";
import { MultiChoiceField } from "@/components/forms/fields/MultiChoiceField";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";
import { TextField } from "@/components/forms/fields/TextField";

interface StepCreateOffer3Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}
export const StepCreateOffer3 = (props: StepCreateOffer3Props) => {
  const messages = useMessages();
  const sectors = messages?.CriteriaCategory?.sectors;
  const { values, errors, onChange, t } = props;
  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step3.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step3.description")}</p>
      </div>

      {/* Titre du poste */}
      <TextField
        name="title"
        label={t("title.label")}
        value={values.title || ""}
        error={errors.title}
        required
        placeholder={t("title.placeholder")}
        onChange={(value: string) => onChange("title", value)}
      />

      {/* Nombre de postes */}
      <TextField
        name="numberOfPositions"
        label={t("numberOfPositions.label")}
        type="number"
        value={values.numberOfPositions || ""}
        error={errors.numberOfPositions}
        placeholder={t("numberOfPositions.placeholder")}
        onChange={(value: string) => onChange("numberOfPositions", parseInt(value, 10) || 1)}
      />

      {/* Description du poste */}
      <TextAreaField
        name="description"
        label={t("description.label")}
        value={values.description || ""}
        error={errors.description}
        required
        type="offer"
        placeholder={t("description.placeholder")}
        rows={6}
        onChange={(value: string) => onChange("description", value)}
      />

      <MultiChoiceField
        name="sectors"
        label={t("sectors.label")}
        helpText={t("sectors.help")}
        required
        options={sectors.map((s: any) => {
          console.log(s);
          return { value: s.id, label: s.title };
        })}
        value={values?.sectors ?? []}
        error={errors?.sectors ?? null}
        onChange={(vals) =>
          onChange(
            "sectors",
            vals.map((v: any) => v),
          )
        }
        columns={2}
      />
    </div>
  );
};
