"use client";

import { X } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InputAddress } from "@/features/address/components/InputAddress";
import { useProfile } from "@/features/profile/hooks/useProfile";

export function SearchCriteriaForm() {
  const t = useTranslations("SearchCriteria");
  const { profile, loading, updateProfile } = useProfile();

  const [jobInput, setJobInput] = useState("");
  const messages = useMessages();

  const availableJobs = messages?.CriteriaCategory?.sectors;

  // Récupération des données du profil
  const selectedJobs = profile?.sectors || [];
  const notificationTypes = profile?.notificationTypes || [];

  // Initialiser les états locaux avec les valeurs du profil
  const [localDistance, setLocalDistance] = useState(profile?.distanceKm?.toString() || "50");
  const [localAddress, setLocalAddress] = useState(
    typeof profile?.address === "string" ? profile.address : profile?.address?.formattedAddress,
  );

  // Synchroniser localDistance avec le profil au chargement
  useEffect(() => {
    if (profile?.distanceKm != null) {
      setLocalDistance(profile.distanceKm.toString());
    } else {
      setLocalDistance("50");
    }
  }, [profile?.distanceKm]);

  // Synchroniser localAddress avec le profil au chargement
  useEffect(() => {
    if (profile?.address) {
      const addressValue =
        typeof profile.address === "string"
          ? profile.address
          : profile.address.formattedAddress || profile.address.line1 || "";

      setLocalAddress(addressValue);
    }
  }, [profile?.address]);

  // Debounce pour sauvegarder la distance
  useEffect(() => {
    if (!localDistance || localDistance === profile?.distanceKm?.toString()) {
      return;
    }

    const timer = setTimeout(() => {
      const distance = localDistance ? parseInt(localDistance, 10) : undefined;
      if (!Number.isNaN(distance as number)) {
        void updateProfile({
          distanceKm: distance,
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localDistance, profile, updateProfile]);

  // Sauvegarder l'adresse (appelé uniquement lors du blur ou sélection)
  const saveAddress = async (addressValue: string) => {
    if (!addressValue) {
      return;
    }

    const currentAddress =
      typeof profile?.address === "string"
        ? profile.address
        : profile?.address?.formattedAddress || "";

    if (addressValue === currentAddress) {
      return;
    }

    await updateProfile({
      address: addressValue,
    });
  };

  // Détermine la méthode de notification principale
  const notificationMethod = notificationTypes.includes("email")
    ? "email"
    : notificationTypes.includes("whatsapp")
      ? "whatsapp"
      : "email";

  const handleAddJob = async () => {
    if (jobInput.trim() && !selectedJobs.includes(jobInput.trim()) && selectedJobs.length < 3) {
      await updateProfile({
        sectors: [...selectedJobs, jobInput.trim()],
      });
      setJobInput("");
    }
  };

  const handleJobKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void handleAddJob();
    }
  };

  const removeJob = async (job: string) => {
    await updateProfile({
      sectors: selectedJobs.filter((j) => j !== job),
    });
  };

  const handleNotificationChange = async (method: string) => {
    const types = [method];
    await updateProfile({
      notificationTypes: types,
    });
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="space-y-8 p-8">
          {/* Métiers skeleton */}
          <div className="space-y-4">
            <div className="h-7 w-40 animate-pulse rounded bg-gray-200" />
            <div className="flex h-10 gap-2">
              <div className="h-full flex-1 animate-pulse rounded-2xl bg-gray-200" />
              <div className="h-full w-24 animate-pulse rounded-2xl bg-gray-200" />
            </div>
            <div className="flex gap-2">
              <div className="h-9 w-32 animate-pulse rounded-full bg-gray-200" />
              <div className="h-9 w-40 animate-pulse rounded-full bg-gray-200" />
            </div>
          </div>

          {/* Contrats skeleton */}
          <div className="space-y-4">
            <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-16 w-full animate-pulse rounded bg-gray-200" />
          </div>

          {/* Adresse et distance skeleton */}
          <div className="space-y-4">
            <div className="h-7 w-44 animate-pulse rounded bg-gray-200" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="h-10 w-full animate-pulse rounded-2xl bg-gray-200" />
              <div className="space-y-2">
                <div className="h-5 w-32 animate-pulse rounded bg-gray-200" />
                <div className="h-10 w-20 animate-pulse rounded-2xl bg-gray-200" />
              </div>
            </div>
          </div>

          {/* Notifications skeleton */}
          <div className="space-y-4">
            <div className="h-7 w-52 animate-pulse rounded bg-gray-200" />
            <div className="space-y-2">
              <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
              <div className="h-6 w-56 animate-pulse rounded bg-gray-200" />
            </div>
          </div>

          {/* Message skeleton */}
          <div className="pt-6">
            <div className="mx-auto h-5 w-80 animate-pulse rounded bg-gray-200" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-4 p-4 md:space-y-8 md:p-8">
        {/* Métiers recherchés */}
        <div className="space-y-3 md:space-y-4">
          <Label className="font-semibold text-base text-gray-900 md:text-lg">
            {t("jobs_label")}
          </Label>

          {/* Input pour ajouter un métier */}
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder={t("job_placeholder")}
              value={jobInput}
              onChange={(e) => setJobInput(e.target.value)}
              onKeyPress={handleJobKeyPress}
              list="jobs-list"
              className="h-10 text-sm md:text-base"
              style={{ borderRadius: "16px" }}
              disabled={selectedJobs.length >= 3}
            />
            <datalist id="jobs-list">
              {availableJobs.map((job: any) => (
                <option key={job.id} value={job.title} />
              ))}
            </datalist>
            <Button
              onClick={handleAddJob}
              disabled={
                !jobInput.trim() ||
                selectedJobs.includes(jobInput.trim()) ||
                selectedJobs.length >= 3
              }
              className="!h-10 border-0 bg-gray-200 px-3 text-black hover:bg-gray-300 md:px-6"
              style={{ borderRadius: "16px" }}
            >
              {t("add")}
            </Button>
          </div>

          {/* Métiers sélectionnés */}
          {selectedJobs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {selectedJobs.map((job) => (
                <div
                  key={job}
                  className="flex items-center gap-1.5 rounded-full bg-gray-300 px-2.5 py-1.5 font-medium text-black text-xs md:gap-2 md:px-3 md:py-2 md:text-sm"
                >
                  {job}
                  <button
                    type="button"
                    onClick={() => removeJob(job)}
                    className="rounded-full p-0.5 hover:bg-yellow-300 md:p-1"
                  >
                    <X className="h-2.5 w-2.5 md:h-3 md:w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Type(s) de contrat */}
        <div className="space-y-4 opacity-50">
          <Label className="font-semibold text-gray-900 text-lg">{t("contracts_label")}</Label>
          <p className="text-gray-500 text-sm italic">Fonctionnalité en cours de développement</p>
        </div>

        {/* Adresse de recherches et distance */}
        <div className="space-y-4">
          <Label className="font-semibold text-gray-900 text-lg">{t("address_label")}</Label>
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
            <InputAddress
              value={localAddress || ""}
              onChange={setLocalAddress}
              onBlur={saveAddress}
              onSelect={saveAddress}
              placeholder={t("address_placeholder")}
            />
            <div>
              <Label htmlFor="maxDistance" className="mb-2 block text-gray-700 text-sm">
                {t("distance_label")}
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="maxDistance"
                  type="number"
                  value={localDistance}
                  onChange={(e) => setLocalDistance(e.target.value)}
                  className="w-20 p-4 text-base"
                  style={{ borderRadius: "16px" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Méthode de notification */}
        <div className="space-y-4">
          <Label className="font-semibold text-gray-900 text-lg">{t("notification_label")}</Label>
          <RadioGroup
            value={notificationMethod}
            onValueChange={(value) => void handleNotificationChange(value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="email" id="email" />
              <Label htmlFor="email" className="text-gray-700">
                {t("notification_email")}
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="whatsapp" id="whatsapp" />
              <Label htmlFor="whatsapp" className="text-gray-700">
                {t("notification_whatsapp")}
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Message de sauvegarde automatique */}
        <div className="pt-6">
          <p className="text-center text-gray-600 text-sm">
            Vos modifications sont enregistrées automatiquement
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
