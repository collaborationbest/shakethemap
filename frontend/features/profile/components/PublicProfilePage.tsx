"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useProfile } from "@/features/profile/hooks/useProfile";
import type { PublicProfile } from "../types/public-profile";
import { ProfileContent } from "./ProfileContent";
import { PublicProfileSkeleton } from "./PublicProfileSkeleton";

export function PublicProfilePage({ profileId }: { profileId: string }) {
  const t = useTranslations("publicProfile");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const { getPublicProfile } = useProfile();

  useEffect(() => {
    if (profileId) {
      getPublicProfile(profileId)
        .then((profile) => {
          setProfile(profile);
          setLoading(false);
        })
        .catch((err: any) => {
          setError(err.message || "Failed to load profile");
          setLoading(false);
        });
    }
  }, [profileId]);

  if (loading) {
    return <PublicProfileSkeleton />;
  }

  if (error || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="text-center">
          <h1 className="mb-4 font-bold text-2xl">{t("notFound.title")}</h1>
          <p>{error || t("notFound.description")}</p>
        </div>
      </div>
    );
  }

  // Fonctions vides pour les props requis mais non utilisés en mode lecture seule
  const handleUpdate = async () => {
    // Mode lecture seule - pas d'update
  };

  return <ProfileContent profile={profile} onUpdate={handleUpdate} editable={false} />;
}
