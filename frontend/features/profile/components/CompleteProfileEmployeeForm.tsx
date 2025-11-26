"use client";

import { MultiChoiceField } from "@/components/forms/fields/MultiChoiceField";
import { NumberField } from "@/components/forms/fields/NumberField";
import { TextAddressField } from "@/components/forms/fields/TextAddressField";

const availableSectors = [
  { value: "alimentation", label: "Alimentation, restauration" },
  { value: "sante", label: "Santé et soin à la personne" },
  { value: "mode", label: "Mode, artisanat d'art et communication" },
  { value: "metallurgie", label: "Métallurgie, mécanique et autres" },
  { value: "construction", label: "Bâtiment et travaux publics" },
  { value: "maintenance", label: "Entretien, maintenance et espaces verts" },
  { value: "multimedia", label: "Multimédia, spectacle et activités" },
];

const notificationTypes = [
  { value: "email", label: "Email" },
  { value: "whatsapp", label: "WhatsApp" },
];

interface CompleteProfileEmployeeFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  isSubmitting: boolean;
  t: (key: string) => string;
}

export default function CompleteProfileEmployeeForm(props: CompleteProfileEmployeeFormProps) {
  const { values, errors, setFieldValue, t } = props;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 px-6">
      {/* Secteurs d'activité */}
      <MultiChoiceField
        name="sectors"
        label={t("sectors.label")}
        helpText={t("sectors.help")}
        required
        options={availableSectors.map((s) => ({ value: s.value, label: t(`sectors.${s.value}`) }))}
        value={values?.sectors ?? []}
        error={errors?.sectors ?? null}
        onChange={(vals) => setFieldValue("sectors", vals)}
        columns={2}
      />

      <TextAddressField
        name="address"
        label={t("address.label")}
        required
        placeholder={t("address.placeholder")}
        value={values?.address ?? ""}
        error={errors?.address ?? null}
        onChange={(v: string) => setFieldValue("address", v)}
        className=""
      />

      {/* Distance en km */}
      <div>
        <NumberField
          name="distanceKm"
          label={t("distance.label")}
          required
          placeholder=""
          value={(values?.distanceKm ?? "").toString()}
          error={errors?.distanceKm ?? null}
          min={1}
          max={200}
          onChange={(v) => setFieldValue("distanceKm", v)}
        />
        <p className="mt-1 text-gray-600 text-sm">{t("distance.help")}</p>
      </div>

      {/* Types de notifications */}
      <MultiChoiceField
        name="notificationTypes"
        label={t("notifications.label")}
        helpText={t("notifications.help")}
        required
        options={notificationTypes.map((n) => ({
          value: n.value,
          label: t(`notifications.${n.value}`),
        }))}
        value={values?.notificationTypes ?? []}
        error={errors?.notificationTypes ?? null}
        onChange={(vals) => setFieldValue("notificationTypes", vals)}
        columns={1}
        className="space-y-4"
      />
    </form>
  );
}
