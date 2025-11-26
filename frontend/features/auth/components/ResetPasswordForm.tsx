"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { TextField } from "@/components/forms/fields/TextField";
import { Button } from "@/components/ui/button";
import type { ResetPasswordRequest } from "../types";

interface ResetPasswordFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  onSubmit: (values: ResetPasswordRequest) => void;
  isSubmitting: boolean;
  t: (key: string) => string;
}

export const ResetPasswordForm = (props: ResetPasswordFormProps) => {
  const { values, errors, setFieldValue, onSubmit, isSubmitting, t } = props;

  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenFromUrl = searchParams.get("token");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Optionally ensure token present before submit
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {!tokenFromUrl && (
        <div className="mb-2 rounded-lg border border-red-400 bg-red-100 p-3 text-red-700">
          {t("invalidLinkDescription")}
        </div>
      )}

      <div className="space-y-2">
        <TextField
          name="newPassword"
          label={t("newPassword.label")}
          value={values.newPassword || ""}
          error={errors.newPassword}
          type="password"
          required
          placeholder={t("newPassword.placeholder")}
          onChange={(value) => setFieldValue("newPassword", value)}
        />
      </div>

      <div className="space-y-2">
        <TextField
          name="confirmPassword"
          label={t("confirmPassword.label")}
          value={values.confirmPassword || ""}
          error={errors.confirmPassword}
          type="password"
          required
          placeholder={t("confirmPassword.placeholder")}
          onChange={(value) => setFieldValue("confirmPassword", value)}
        />
      </div>

      <Button
        type="submit"
        className="mt-2 sm:mx-auto"
        style={{ width: "233px" }}
        disabled={isSubmitting}
      >
        {isSubmitting ? t("sending") : t("send")}
      </Button>

      <div className="text-center">
        <p className="text-gray-600 text-sm">
          {t("remembered")}{" "}
          <Button
            className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
            onClick={() => router.push("/login")}
          >
            {t("signin")}
          </Button>
        </p>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
