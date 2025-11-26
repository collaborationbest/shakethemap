// components/forms/steps/StepCreateOffer3.tsx
"use client";

import type { z } from "zod";
import { TextAddressField } from "@/components/forms/fields/TextAddressField";
import { TextField } from "@/components/forms/fields/TextField";
import { BooleanField } from "../../../../../components/forms/fields/BooleanField";
import { CustomDatePicker } from "../../../../../components/forms/fields/CustomDatePicker";
import { NumberField } from "../../../../../components/forms/fields/NumberField";
import { SelectField } from "../../../../../components/forms/fields/SelectField";

interface StepCreateOffer4Props {
  values: Record<string, any>;
  errors: Record<string, z.ZodError | null>;
  onChange: (field: string, value: any) => void;
  t: (key: string) => string;
}
export const StepCreateOffer4 = (props: StepCreateOffer4Props) => {
  const { values, errors, onChange, t } = props;
  return (
    <div className="space-y-6 px-2">
      <div className="mb-6">
        <h2 className="font-semibold text-2xl text-gray-900 dark:text-white">{t("step4.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("step4.description")}</p>
      </div>

      {/* Expérience requise */}
      <NumberField
        name="experienceRequired"
        label={t("experienceRequired.label")}
        value={values.experienceRequired || ""}
        error={errors.experienceRequired}
        required
        min={0}
        max={60}
        step={1}
        onChange={(value: number) => onChange("experienceRequired", value)}
      />

      {/* Type de mission */}
      <SelectField
        name="missionStartType"
        label={t("missionStartType.label")}
        value={values.missionStartType || ""}
        error={errors.missionStartType}
        required
        options={[
          { value: "IMMEDIATE", label: t("missionStartType.options.IMMEDIATE") },
          { value: "SPECIFIC_DATE", label: t("missionStartType.options.SPECIFIC_DATE") },
        ]}
        onChange={(value: string) => onChange("missionStartType", value)}
      />

      {/* Date de début de mission */}
      {values.missionStartType === "SPECIFIC_DATE" && (
        <div className="space-y-2">
          <div className="font-medium text-gray-700 text-sm">
            {t("missionStartDate.div")} <span className="text-red-500">*</span>
          </div>
          <CustomDatePicker
            name="missionStartDate"
            label={t("missionStartDate.label")}
            value={values.missionStartDate || ""}
            onChange={(value) => onChange("missionStartDate", value)}
            placeholder={t("missionStartDate.placeholder")}
            minDate={new Date()}
            error={errors.missionStartDate?.message}
          />
        </div>
      )}

      <SelectField
        name="contractType"
        label={t("contractType.label")}
        value={values.contractType || ""}
        error={errors.contractType}
        required
        options={[
          { value: "CDI", label: t("contractType.options.CDI") },
          { value: "CDD", label: t("contractType.options.CDD") },
          { value: "INTERIM", label: t("contractType.options.INTERIM") },
        ]}
        onChange={(value: string) => {
          onChange("contractType", value);
        }}
      />
      {/* Remplacement congé parental */}

      <BooleanField
        name="parentalLeaveReplacement"
        label={t("parentalLeaveReplacement.label")}
        value={values.parentalLeaveReplacement || ""}
        error={errors.parentalLeaveReplacement}
        variant="checkbox"
        onChange={(value: boolean) => onChange("parentalLeaveReplacement", value)}
      />
      {/* Lieu de travail */}
      <TextAddressField
        name="workLocation"
        label={t("workLocation.label")}
        value={values.workLocation || ""}
        error={errors.workLocation}
        required
        placeholder={t("workLocation.placeholder")}
        onChange={(value: string) => onChange("workLocation", value)}
      />
      {/* Type de temps de travail */}
      <SelectField
        name="workTimeType"
        label={t("workTimeType.label")}
        value={values.workTimeType || ""}
        required
        options={[
          { value: "FULL_TIME", label: t("workTimeType.options.FULL_TIME") },
          { value: "PART_TIME", label: t("workTimeType.options.PART_TIME") },
          { value: "TO_BE_DEFINED", label: t("workTimeType.options.TO_BE_DEFINED") },
        ]}
        error={errors.workTimeType}
        onChange={(value: string) => onChange("workTimeType", value)}
      />

      {/* Nombre d'heures par semaine / conditionnel */}
      {values.workTimeType === "PART_TIME" && (
        <NumberField
          name="hoursPerWeek"
          label={t("hoursPerWeek.label")}
          value={values.hoursPerWeek || ""}
          min={1}
          max={48}
          step={1}
          error={errors.hoursPerWeek}
          placeholder={t("hoursPerWeek.placeholder")}
          onChange={(value: number) => onChange("hoursPerWeek", value)}
        />
      )}
      {/* Remarques */}
      <TextField
        name="remarks"
        label={t("remarks.label")}
        value={values.remarks || ""}
        error={errors.remarks}
        placeholder={t("remarks.placeholder")}
        onChange={(value: string) => onChange("remarks", value)}
      />
    </div>
  );
};
