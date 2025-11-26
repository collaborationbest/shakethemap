"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export const RegisterChoice = ({ t }: { t: (key: string) => string }) => {
  const router = useRouter();
  const [selectedRole, _setSelectedRole] = useState<string | null>(null);

  const handleRoleSelect = (role: string) => {
    // Redirect immediately to the appropriate registration page
    if (role === "employee") {
      router.push("/register/employee");
    } else if (role === "pro") {
      router.push("/register/pro");
    }
  };

  const _handleEmailRegister = () => {
    if (!selectedRole) return;

    // Passer le rôle via query params
    router.push(`/register/email?role=${selectedRole}`);
  };

  const handleLoginClick = () => {
    router.push("/login");
  };

  return (
    <div>
      <div className="flex w-full flex-col gap-4">
        <div
          className="w-full cursor-pointer rounded-2xl border-2 border-gray-300 p-4 transition-all hover:border-gray-400 hover:bg-gray-50"
          onClick={() => handleRoleSelect("employee")}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <span className="text-xl">👤</span>
            </div>
            <div className="text-left">
              <p className="font-medium text-lg">{t("employeeCardTitle")}</p>
              <p className="text-gray-600 text-sm">{t("employeeCardSubtitle")}</p>
            </div>
          </div>
        </div>

        <div
          className="w-full cursor-pointer rounded-2xl border-2 border-gray-300 p-4 transition-all hover:border-gray-400 hover:bg-gray-50"
          onClick={() => handleRoleSelect("pro")}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <span className="text-xl">🏢</span>
            </div>
            <div className="text-left">
              <p className="font-medium text-lg">{t("proCardTitle")}</p>
              <p className="text-gray-600 text-sm">{t("proCardSubtitle")}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 w-full text-left">
        {t("alreadyHaveAccount")}{" "}
        <span onClick={handleLoginClick} className="see-more-link cursor-pointer">
          {t("login")}
        </span>
      </p>
    </div>
  );
};
