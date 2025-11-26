// components/forms/steps/StepCreateOffer1.tsx
"use client";

import type { z } from "zod";
import { FileField } from "@/components/forms/fields/FileField";
import { TextAddressField } from "@/components/forms/fields/TextAddressField";
import { TextField } from "@/components/forms/fields/TextField";

interface StepCreateOffer1Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}

export const StepCreateOffer1 = (props: StepCreateOffer1Props) => {
  const { values, errors, onChange, t } = props;

  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step1.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step1.description")}</p>
      </div>

      {/* Nom de l'entreprise */}
      <TextField
        name="companyName"
        label={t("companyName.label")}
        value={values.companyName || ""}
        error={errors.companyName}
        required
        placeholder={t("companyName.placeholder")}
        onChange={(value: string) => onChange("companyName", value)}
      />

      {/* Numéro d'enregistrement et site web */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TextField
          name="companyRegistrationNumber"
          label={t("companyRegistrationNumber.label")}
          value={values.companyRegistrationNumber || ""}
          error={errors.companyRegistrationNumber}
          placeholder={t("companyRegistrationNumber.placeholder")}
          onChange={(value: string) => onChange("companyRegistrationNumber", value)}
        />

        <TextField
          name="companyWebsite"
          label={t("companyWebsite.label")}
          type="url"
          value={values.companyWebsite || ""}
          error={errors.companyWebsite}
          placeholder={t("companyWebsite.placeholder")}
          onChange={(value: string) => onChange("companyWebsite", value)}
        />
      </div>

      {/* Section adresse de l'entreprise */}
      <div className="border-gray-200 border-t pt-6 dark:border-gray-700">
        <TextAddressField
          name="companyAddress"
          label={t("companyAddress.label")}
          value={values.companyAddress || ""}
          error={errors.companyAddress}
          required
          placeholder={t("companyAddress.placeholder")}
          onChange={(value: string) => onChange("companyAddress", value)}
        />
      </div>

      {/* Logo de l'entreprise */}
      <div className="border-gray-200 border-t pt-6 dark:border-gray-700">
        <FileField
          name="companyLogo"
          label={t("companyLogo.label")}
          value={values.companyLogo || null}
          error={errors.companyLogo}
          accept="image/*"
          helpText={t("companyLogoHelp.placeholder")}
          onChange={(file: File | null) => onChange("companyLogo", file)}
        />
      </div>
    </div>
  );
};
