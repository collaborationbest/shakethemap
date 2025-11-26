"use client";

import type React from "react";
import { TextField } from "@/components/forms/fields/TextField";
import { Button } from "@/components/ui/button";

interface ForgotPasswordFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  submitForm: () => void;
  isSubmitting: boolean;
  t: (key: string) => string;
}

export const ForgotPasswordForm = (props: ForgotPasswordFormProps) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting, t } = props;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitForm();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        name="email"
        label={t("email.label")}
        value={values.email || ""}
        error={errors.email}
        type="email"
        required
        placeholder={t("email.placeholder")}
        onChange={(value) => setFieldValue("email", value)}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-6"
        style={{
          width: "233px",
        }}
      >
        {isSubmitting ? t("sending") : t("send")}
      </Button>
    </form>
  );
};

export default ForgotPasswordForm;
