"use client";

import type React from "react";
import { TextField } from "@/components/forms/fields/TextField";
import { TextPasswordField } from "@/components/forms/fields/TextPasswordField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { SignupProRequest } from "../types";

interface RegisterProFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  onSubmit: (values: SignupProRequest) => void;
  isSubmitting: boolean;
  apiError: string | null;
  t: (key: string) => string;
}

export const RegisterProForm = (props: RegisterProFormProps) => {
  const { values, errors, setFieldValue, onSubmit, isSubmitting, apiError, t } = props;

  const handleSubmit = (e: React.FormEvent) => {
    console.log(values);
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <TextField
        name="companyName"
        label={t("companyNameLabel")}
        value={values.companyName || ""}
        error={errors.companyName}
        required
        placeholder={t("companyNamePlaceholder") ?? ""}
        onChange={(value) => setFieldValue("companyName", value)}
      />

      <TextField
        name="email"
        label={t("emailLabel")}
        value={values.email || ""}
        error={errors.email}
        type="email"
        required
        placeholder={t("emailPlaceholder") ?? ""}
        onChange={(value) => setFieldValue("email", value)}
      />

      <div className="space-y-2">
        <TextPasswordField
          name="password"
          label={t("passwordLabel")}
          value={values.password || ""}
          error={errors.password}
          required
          placeholder={""}
          onChange={(value) => setFieldValue("password", value)}
          className="!space-y-0"
        />
        <p className="mt-1 text-gray-600 text-xs">{t("passwordHint")}</p>
      </div>

      <TextPasswordField
        name="confirmPassword"
        label={t("confirmPasswordLabel")}
        value={values.confirmPassword || ""}
        error={errors.confirmPassword}
        required
        placeholder={""}
        onChange={(value) => setFieldValue("confirmPassword", value)}
      />

      <div className="flex items-start gap-2">
        <Checkbox
          id="acceptTerms"
          checked={!!values.acceptTerms}
          onCheckedChange={(checked: boolean | "indeterminate") =>
            setFieldValue("acceptTerms", checked === true)
          }
          className="mt-1"
        />
        <label htmlFor="acceptTerms" className="text-sm leading-relaxed">
          {t("acceptTermsPrefix")} <span className="bold-link cursor-pointer">{t("terms")}</span>{" "}
          {t("and")} <span className="bold-link cursor-pointer">{t("privacy")}</span>.
        </label>
      </div>
      {errors.acceptTerms && (
        <p className="text-red-600 text-sm">
          {errors.acceptTerms?.errors?.[0]?.message || String(errors.acceptTerms)}
        </p>
      )}

      <Button
        type="submit"
        className="mt-2 sm:mx-auto"
        style={{ width: "233px" }}
        disabled={isSubmitting}
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>

      {apiError && <p className="text-red-600 text-sm">{apiError}</p>}

      <div className="text-center">
        <p className="text-gray-600 text-sm">
          {t("alreadyHaveAccount")}{" "}
          <a href="/login" className="font-medium text-blue-600 hover:text-blue-500">
            {t("login")}
          </a>
        </p>
      </div>
    </form>
  );
};

export default RegisterProForm;
