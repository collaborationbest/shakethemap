// components/forms/steps/RegisterEmployeeForm.tsx
"use client";

import type React from "react";
import { TextField } from "@/components/forms/fields/TextField";
import { TextPasswordField } from "@/components/forms/fields/TextPasswordField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { SignupEmployeeRequest } from "../types";

interface RegisterEmployeeFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  onSubmit: (values: SignupEmployeeRequest) => void;
  isSubmitting: boolean;
  apiError: string | null;
  t: (key: string) => string;
}

export const RegisterEmployeeForm = (props: RegisterEmployeeFormProps) => {
  const { values, errors, setFieldValue, onSubmit, isSubmitting, apiError, t } = props;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          name="firstName"
          label={t("firstName.label")}
          value={values.firstName || ""}
          error={errors.firstName}
          required
          placeholder={t("firstName.placeholder") ?? "Jean"}
          onChange={(value) => setFieldValue("firstName", value)}
        />
        <TextField
          name="lastName"
          label={t("lastName.label")}
          value={values.lastName || ""}
          error={errors.lastName}
          required
          placeholder={t("lastName.placeholder") ?? "Dupont"}
          onChange={(value) => setFieldValue("lastName", value)}
        />
      </div>

      <TextField
        name="email"
        label={t("email.label")}
        value={values.email || ""}
        error={errors.email}
        type="email"
        required
        placeholder={t("email.placeholder") ?? "email@exemple.com"}
        onChange={(value) => setFieldValue("email", value)}
      />

      <div className="space-y-2">
        <TextPasswordField
          name="password"
          label={t("password.label")}
          value={values.password || ""}
          error={errors.password}
          required
          placeholder={t("password.placeholder") ?? ""}
          onChange={(value) => setFieldValue("password", value)}
          className="!space-y-0"
        />
        <p className="mt-1 text-gray-600 text-xs">{t("passwordHint")}</p>
      </div>

      <TextPasswordField
        name="confirmPassword"
        label={t("confirmPassword.label")}
        value={values.confirmPassword || ""}
        error={errors.confirmPassword}
        required
        placeholder={t("confirmPassword.placeholder") ?? ""}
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

export default RegisterEmployeeForm;
