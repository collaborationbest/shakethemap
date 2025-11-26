// components/forms/steps/LoginForm.tsx
"use client";

import { useRouter } from "next/navigation";
import { TextField } from "@/components/forms/fields/TextField";
import { TextPasswordField } from "@/components/forms/fields/TextPasswordField";
import { Button } from "@/components/ui/button";
import { initiateGoogleAuth } from "@/features/auth/api/auth";
import { useRemoveExtensionAttributes } from "@/hooks/useRemoveExtensionAttributes";
import { GoogleIcon } from "../../../components/icons";
import type { LoginRequest } from "../types";

interface LoginFormProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  onSubmit: (values: LoginRequest) => void;
  isSubmitting: boolean;
  apiError: string | null;
  t: (key: string) => string;
}

export const LoginForm = (props: LoginFormProps) => {
  const { values, errors, setFieldValue, onSubmit, isSubmitting, apiError, t } = props;
  const router = useRouter();

  // Remove attributes added by browser extensions to prevent console warnings
  useRemoveExtensionAttributes("form");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };
  const handleGoogleLogin = () => {
    console.log("Connexion avec Google");
    initiateGoogleAuth();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
      {/* Bouton Google */}
      <Button
        type="button"
        onClick={handleGoogleLogin}
        className="mb-6 flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-gray-300 bg-white text-black hover:bg-gray-50"
        variant={"blackWhite"}
      >
        <GoogleIcon />
        {t("googleButton")}
      </Button>
      <div className="mb-6 flex items-center">
        <div className="flex-1 border-gray-300 border-t"></div>
        <span className="px-4 text-gray-500">{t("or")}</span>
        <div className="flex-1 border-gray-300 border-t"></div>
      </div>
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

      <TextPasswordField
        name="password"
        label={t("password.label")}
        value={values.password || ""}
        error={errors.password}
        required
        placeholder={t("password.placeholder")}
        onChange={(value) => setFieldValue("password", value)}
      />

      {/* Forgot password on the right*/}
      <div className="flex items-center justify-end">
        <Button
          type="button"
          onClick={() => router.push("/forgot-password")}
          className="text-blue-600 text-sm hover:text-blue-500"
          variant={"link"}
        >
          {t("forgotPassword")}
        </Button>
      </div>

      {apiError && <p className="text-red-600 text-sm">{apiError}</p>}

      <Button
        type="submit"
        className="mt-6 sm:mx-auto"
        style={{
          width: "233px",
        }}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Connexion..." : t("submit")}
      </Button>

      <div className="text-center">
        <p className="text-gray-600 text-sm">
          {t("noAccount")}{" "}
          <Button
            type="button"
            onClick={() => router.push("/register")}
            className="px-0 font-medium text-blue-600 hover:text-blue-500"
            variant={"link"}
          >
            {t("signup")}
          </Button>
        </p>
      </div>
    </form>
  );
};
