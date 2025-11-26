"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  getEmail,
  requestEmailChange,
  type UpdateEmailDto,
  type UpdatePasswordDto,
} from "@/lib/api/users";

export default function AccountInfoPage() {
  const router = useRouter();
  const { toast } = useToast();
  const t = useTranslations("AccountInfo");

  const [formData, setFormData] = useState({
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [emailChangeRequested, setEmailChangeRequested] = useState(false);
  const [passwordUpdateSuccess, setPasswordUpdateSuccess] = useState(false);

  // Charger les informations existantes au montage
  useEffect(() => {
    const loadUserInfo = async () => {
      setIsLoading(true);
      try {
        const userInfo = await getEmail();
        setFormData((prev) => ({
          ...prev,
          email: userInfo.email || "",
        }));
      } catch (error) {
        console.error("Erreur lors du chargement des informations:", error);
        toast({
          title: t("error_title"),
          description: t("error_loading"),
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadUserInfo();
  }, [toast]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRequestEmailChange = async () => {
    if (!formData.email) {
      toast({
        title: t("error_title"),
        description: t("validation_email_required"),
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    try {
      const emailData: UpdateEmailDto = { email: formData.email };
      await requestEmailChange(emailData);
      setEmailChangeRequested(true);
      toast({
        title: t("email_sent_title"),
        description: t("email_sent_description"),
      });
    } catch (error) {
      console.error("Erreur lors de la demande de changement d'email:", error);
      toast({
        title: t("error_title"),
        description: t("error_email_send"),
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!formData.newPassword || !formData.confirmPassword) {
      toast({
        title: t("error_title"),
        description: t("validation_password_fields"),
        variant: "destructive",
      });
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast({
        title: t("error_title"),
        description: t("validation_password_mismatch"),
        variant: "destructive",
      });
      return;
    }

    if (formData.newPassword.length < 8) {
      toast({
        title: t("error_title"),
        description: t("validation_password_too_short"),
        variant: "destructive",
      });
      return;
    }

    setIsChangingPassword(true);
    try {
      const _passwordData: UpdatePasswordDto = {
        password: formData.newPassword,
      };

      setPasswordUpdateSuccess(true);
      toast({
        title: t("password_success_message"),
        description: "",
      });
      // Réinitialiser les champs de mot de passe
      setFormData((prev) => ({
        ...prev,
        newPassword: "",
        confirmPassword: "",
      }));

      // Masquer le message de succès après 3 secondes
      setTimeout(() => {
        setPasswordUpdateSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Erreur lors du changement de mot de passe:", error);
      toast({
        title: t("error_title"),
        description: t("error_password_update"),
        variant: "destructive",
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header avec bouton retour */}
        <div className="mb-8 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="changa-one font-bold text-gray-900" style={{ fontSize: "56px" }}>
              {t("title")}
            </h1>
            <p className="mt-1 text-gray-600">{t("subtitle")}</p>
          </div>
        </div>

        {/* Contenu principal */}
        <Card className="bg-transparent">
          <CardContent className="p-8">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-gray-600">Chargement...</div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Section Email */}
                <div className="space-y-6">
                  <h2 className="font-semibold text-gray-900 text-xl">
                    {t("email_section_title")}
                  </h2>

                  {emailChangeRequested ? (
                    <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
                      <div className="text-center">
                        <div className="mb-2 font-medium text-green-600 text-lg">
                          ✅ Email envoyé
                        </div>
                        <p className="text-gray-700">Un email a été envoyé à votre adresse email</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="font-semibold text-gray-900 text-lg">
                          {t("email_label")}*
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="w-full border-2 border-gray-300 p-4 text-base focus:border-black"
                          style={{ borderRadius: "16px" }}
                        />
                      </div>

                      <div className="flex flex-col gap-4 sm:flex-row">
                        <Button
                          onClick={handleRequestEmailChange}
                          disabled={isSaving}
                          variant="yellowBlack"
                        >
                          {isSaving ? t("email_send_in_progress") : t("email_request_button")}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section Mot de passe */}
                <div className="space-y-6 border-gray-200 border-t pt-6">
                  <h2 className="font-semibold text-gray-900 text-xl">
                    {t("password_section_title")}
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="newPassword"
                          className="font-semibold text-gray-900 text-lg"
                        >
                          {t("new_password_label")}*
                        </Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={formData.newPassword}
                          onChange={(e) => handleInputChange("newPassword", e.target.value)}
                          className="w-full border-2 border-gray-300 p-4 text-base focus:border-black"
                          style={{ borderRadius: "16px" }}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="confirmPassword"
                          className="font-semibold text-gray-900 text-lg"
                        >
                          {t("confirm_password_label")}*
                        </Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          className="w-full border-2 border-gray-300 p-4 text-base focus:border-black"
                          style={{ borderRadius: "16px" }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Button
                        onClick={handleChangePassword}
                        disabled={isChangingPassword}
                        variant="yellowBlack"
                      >
                        {isChangingPassword ? t("changing_password") : t("change_password_button")}
                      </Button>

                      {passwordUpdateSuccess && (
                        <div className="flex items-center gap-2 font-medium text-green-600">
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
                            ✓
                          </div>
                          {t("password_success_message")}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
