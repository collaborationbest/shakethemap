"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { FieldEditModal } from "@/components/modals/FieldEditModal";
import { MultiFieldEditModal } from "@/components/modals/MultiFieldEditModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Muted } from "@/components/ui/typography";
import { getPublicCandidateUrl } from "@/features/profile/utils/get-public-candidate-url";
import { useToast } from "@/hooks/use-toast";
import type { Profile } from "../types/profile";
import type { PublicProfile } from "../types/public-profile";

interface ProfileContentProps {
  profile: Profile | PublicProfile;
  onUpdate: (field: string, value: string) => Promise<void>;
  onMultiUpdate?: (fields: Record<string, string | number>) => Promise<void>;
  onPhotoUpload?: (file: File) => Promise<void>;
  editable?: boolean;
}

export function ProfileContent({
  profile,
  onUpdate,
  onMultiUpdate,
  onPhotoUpload,
  editable = true,
}: ProfileContentProps) {
  const router = useRouter();
  const { toast } = useToast();
  const t = useTranslations("profileContent");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handler pour l'upload de photo
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validation du fichier
    if (!file.type.startsWith("image/")) {
      toast({
        title: t("photoUpload.errorTitle"),
        description: t("photoUpload.errorInvalidType"),
        variant: "destructive",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: t("toast.errorTitle"),
        description: t("photoUpload.errorMaxSize"),
        variant: "destructive",
      });
      return;
    }

    if (onPhotoUpload) {
      await onPhotoUpload(file);
    }

    // Reset input pour permettre de re-uploader la même image
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // États pour les modales d'édition
  const [editModal, setEditModal] = useState<{
    isOpen: boolean;
    field: string;
    title: string;
    description: string;
    fieldLabel: string;
    initialValue: string;
    fieldType: "text" | "textarea";
  }>({
    isOpen: false,
    field: "",
    title: "",
    description: "",
    fieldLabel: "",
    initialValue: "",
    fieldType: "text",
  });

  // État pour le modal multi-champs
  const [multiFieldModal, setMultiFieldModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    fields: Array<{
      name: string;
      label: string;
      placeholder?: string;
      type?: "text" | "number";
      initialValue: string | number;
    }>;
  }>({
    isOpen: false,
    title: "",
    description: "",
    fields: [],
  });

  const openEditModal = (
    field: string,
    title: string,
    description: string,
    fieldLabel: string,
    initialValue: string,
    fieldType: "text" | "textarea" = "text",
  ) => {
    setEditModal({
      isOpen: true,
      field,
      title,
      description,
      fieldLabel,
      initialValue,
      fieldType,
    });
  };

  const handleSave = async (value: string) => {
    try {
      await onUpdate(editModal.field, value);
      toast({
        title: t("toast.successTitle"),
        description: t("toast.successDescription"),
      });
      setEditModal({ ...editModal, isOpen: false });
    } catch (_error) {
      toast({
        title: t("toast.errorTitle"),
        description: t("toast.errorDescription"),
        variant: "destructive",
      });
    }
  };

  const openMultiFieldModal = (
    title: string,
    description: string,
    fields: Array<{
      name: string;
      label: string;
      placeholder?: string;
      type?: "text" | "number";
      initialValue: string | number;
    }>,
  ) => {
    setMultiFieldModal({
      isOpen: true,
      title,
      description,
      fields,
    });
  };

  const handleMultiSave = async (values: Record<string, string | number>) => {
    try {
      if (onMultiUpdate) {
        await onMultiUpdate(values);
      }
      toast({
        title: t("toast.successTitle"),
        description: t("toast.successDescription"),
      });
      setMultiFieldModal({ ...multiFieldModal, isOpen: false });
    } catch (_error) {
      toast({
        title: t("toast.errorTitle"),
        description: t("toast.errorDescription"),
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen space-y-4 pt-4 md:space-y-6 md:pt-6">
      {/* Top Navigation */}
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 md:px-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100"
          style={{ borderRadius: "16px" }}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        {editable && (
          <Button variant="ghost" onClick={() => router.push(getPublicCandidateUrl(profile))}>
            <span className="text-xs md:text-sm">{t("navigation.viewPublicProfile")}</span>
            <img src="/icon-eye.svg" alt="Voir" className="ml-1 h-4 w-4 md:ml-2" />
          </Button>
        )}
      </div>

      {/* Header with Profile */}
      <Card className="mx-4 max-w-5xl md:mx-auto lg:mx-auto">
        <CardContent className="p-4 md:p-8">
          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
            {/* Photo de profil */}
            <div className="relative">
              <Avatar
                className={`h-24 w-24 flex-shrink-0 md:h-32 md:w-32 lg:h-48 lg:w-48 ${editable ? "cursor-pointer transition-opacity hover:opacity-80" : ""}`}
                onClick={editable ? () => fileInputRef.current?.click() : undefined}
                title={editable ? t("photoUpload.changePhotoTitle") : undefined}
              >
                <AvatarImage
                  src={
                    profile.picture
                      ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${profile.picture}`
                      : undefined
                  }
                  alt={`${profile.firstName} ${profile.lastName}`}
                />
                <AvatarFallback className="font-bold text-3xl md:text-4xl lg:text-6xl">
                  {profile.firstName?.[0]}
                  {profile.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              {/* Input file caché */}
              {editable && (
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              )}
            </div>

            {/* Nom et titre */}
            <div className="w-full flex-1 text-center md:text-left">
              <div className="flex items-start justify-center md:justify-start">
                <h1 className="font-bold text-2xl md:text-4xl lg:text-5xl">
                  {profile.firstName && profile.firstName.length > 15
                    ? `${profile.firstName.substring(0, 15)}...`
                    : profile.firstName}{" "}
                  {profile.lastName && profile.lastName.length > 15
                    ? `${profile.lastName.substring(0, 15)}...`
                    : profile.lastName}
                </h1>
                {editable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      openMultiFieldModal(
                        t("modals.editName.title"),
                        t("modals.editName.description"),
                        [
                          {
                            name: "firstName",
                            label: t("modals.editName.firstNameLabel"),
                            placeholder: t("modals.editName.firstNamePlaceholder"),
                            initialValue: profile.firstName || "",
                          },
                          {
                            name: "lastName",
                            label: t("modals.editName.lastNameLabel"),
                            placeholder: t("modals.editName.lastNamePlaceholder"),
                            initialValue: profile.lastName || "",
                          },
                        ],
                      )
                    }
                    className="mt-2"
                  >
                    <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="mt-3 flex items-center justify-center md:mt-6 md:justify-start">
                {profile.yearsOfExperience !== undefined ? (
                  <p className="text-sm md:text-base">
                    <span className="text-xs md:text-sm">{profile.yearsOfExperience}</span>{" "}
                    {t("profileHeader.yearsOfExperience")}
                  </p>
                ) : (
                  <Muted>{t("profileHeader.addYearsOfExperience")}</Muted>
                )}
                {editable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      openMultiFieldModal(
                        profile.yearsOfExperience !== undefined
                          ? t("modals.editExperience.titleEdit")
                          : t("modals.editExperience.titleAdd"),
                        t("modals.editExperience.description"),
                        [
                          {
                            name: "yearsOfExperience",
                            label: t("modals.editExperience.label"),
                            placeholder: t("modals.editExperience.placeholder"),
                            type: "number",
                            initialValue: profile.yearsOfExperience || 0,
                          },
                        ],
                      )
                    }
                  >
                    <img src="/icon-modify.svg" alt={t("common.modify")} className="h-3 w-3" />
                  </Button>
                )}
              </div>
              <div className="flex items-center justify-center md:justify-start">
                {profile.diploma ? (
                  <p className="text-sm md:text-base">
                    <span className="text-xs md:text-sm">{t("profileHeader.diplomaLabel")}</span>{" "}
                    {profile.diploma}
                  </p>
                ) : (
                  <Muted>{t("profileHeader.addDiploma")}</Muted>
                )}
                {editable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      openEditModal(
                        "diploma",
                        profile.diploma
                          ? t("modals.editDiploma.titleEdit")
                          : t("modals.editDiploma.titleAdd"),
                        t("modals.editDiploma.description"),
                        t("modals.editDiploma.label"),
                        profile.diploma || "",
                        "text",
                      )
                    }
                    className="ml-2"
                  >
                    <img src="/icon-modify.svg" alt={t("common.modify")} className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="space-y-4 px-4 pb-8 md:space-y-6 md:px-6">
        {/* Description et Expérience côte à côte */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* Section Description */}
          <Card>
            <CardContent className="p-4 md:p-8">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-lg md:text-2xl">
                  {t("sections.description.title")}
                </h2>
                {editable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      openEditModal(
                        "publicDescription",
                        t("modals.editDescription.title"),
                        t("modals.editDescription.description"),
                        t("modals.editDescription.label"),
                        profile.publicDescription || "",
                        "textarea",
                      )
                    }
                  >
                    <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="space-y-4 md:space-y-6">
                {profile.publicDescription ? (
                  <p className="text-sm md:text-base">{profile.publicDescription}</p>
                ) : (
                  <Muted>{t("sections.description.placeholder")}</Muted>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg md:text-2xl">
                      {t("sections.motivations.title")}
                    </h2>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openEditModal(
                            "motivations",
                            t("modals.editMotivations.title"),
                            t("modals.editMotivations.description"),
                            t("modals.editMotivations.label"),
                            profile.motivations || "",
                            "textarea",
                          )
                        }
                      >
                        <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {profile.motivations ? (
                    <p className="text-sm md:text-base">{profile.motivations}</p>
                  ) : (
                    <Muted>{t("sections.motivations.placeholder")}</Muted>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg md:text-2xl">
                      {t("sections.strengths.title")}
                    </h2>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openEditModal(
                            "strengths",
                            t("modals.editStrengths.title"),
                            t("modals.editStrengths.description"),
                            t("modals.editStrengths.label"),
                            profile.strengths || "",
                            "textarea",
                          )
                        }
                      >
                        <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {profile.strengths ? (
                    <p className="text-sm md:text-base">{profile.strengths}</p>
                  ) : (
                    <Muted>{t("sections.strengths.placeholder")}</Muted>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section Expérience */}
          <Card>
            <CardContent className="p-4 md:p-8">
              <div className="space-y-4 md:space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg md:text-2xl">
                      {t("sections.background.title")}
                    </h2>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openEditModal(
                            "background",
                            t("modals.editBackground.title"),
                            t("modals.editBackground.description"),
                            t("modals.editBackground.label"),
                            profile.background || "",
                            "textarea",
                          )
                        }
                      >
                        <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {profile.background ? (
                    <p className="text-sm md:text-base">{profile.background}</p>
                  ) : (
                    <Muted>{t("sections.background.placeholder")}</Muted>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg md:text-2xl">
                      {t("sections.skills.title")}
                    </h2>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openEditModal(
                            "skills",
                            t("modals.editSkills.title"),
                            t("modals.editSkills.description"),
                            t("modals.editSkills.label"),
                            profile.skills || "",
                            "textarea",
                          )
                        }
                      >
                        <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {profile.skills ? (
                    <p className="text-sm md:text-base">{profile.skills}</p>
                  ) : (
                    <Muted>{t("sections.skills.placeholder")}</Muted>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg md:text-2xl">
                      {t("sections.expectations.title")}
                    </h2>
                    {editable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openEditModal(
                            "expectations",
                            t("modals.editExpectations.title"),
                            t("modals.editExpectations.description"),
                            t("modals.editExpectations.label"),
                            profile.expectations || "",
                            "textarea",
                          )
                        }
                      >
                        <img src="/icon-modify.svg" alt={t("common.modify")} className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {profile.expectations ? (
                    <p className="text-sm md:text-base">{profile.expectations}</p>
                  ) : (
                    <Muted>{t("sections.expectations.placeholder")}</Muted>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal d'édition */}
      <FieldEditModal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal({ ...editModal, isOpen: false })}
        onSave={handleSave}
        title={editModal.title}
        description={editModal.description}
        fieldLabel={editModal.fieldLabel}
        fieldType={editModal.fieldType === "text" ? "input" : editModal.fieldType}
        placeholder={t("modals.fieldPlaceholder", { field: editModal.fieldLabel.toLowerCase() })}
        initialValue={editModal.initialValue}
        context={`L utilisateur veut creer son profil candidat sur un site de recrutement. Le texte en question concerne ${editModal.fieldLabel.toLowerCase()}, ${editModal.description}, ameliore le texte en fonction de ce contexte. Ne donne que le texte ameliore.`}
      />

      {/* Modal multi-champs */}
      <MultiFieldEditModal
        isOpen={multiFieldModal.isOpen}
        onClose={() => setMultiFieldModal({ ...multiFieldModal, isOpen: false })}
        onSave={handleMultiSave}
        title={multiFieldModal.title}
        description={multiFieldModal.description}
        fields={multiFieldModal.fields}
      />
    </div>
  );
}
