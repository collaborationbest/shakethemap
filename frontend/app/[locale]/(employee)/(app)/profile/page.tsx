"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProfileContent } from "@/features/profile/components/ProfileContent";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const _router = useRouter();
  const { toast } = useToast();
  const { profile, loading, updateProfile, uploadPhoto } = useProfile();

  const handleUpdate = async (field: string, value: string) => {
    await updateProfile({ [field]: value });
  };

  const handleMultiUpdate = async (fields: Record<string, string | number>) => {
    await updateProfile(fields);
  };

  const handlePhotoUpload = async (file: File) => {
    try {
      await uploadPhoto(file);
      toast({
        title: "Succès",
        description: "Photo de profil mise à jour avec succès",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message || "Impossible de télécharger la photo",
        variant: "destructive",
      });
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen space-y-6 px-6 pt-6">
        <div className="mx-auto max-w-5xl">
          <Skeleton className="mb-6 h-10 w-64" />
        </div>
        <Card className="mx-auto max-w-5xl">
          <CardContent className="p-8">
            <div className="flex flex-col items-center gap-8 md:flex-row">
              <Skeleton className="h-48 w-48 flex-shrink-0 rounded-full" />
              <div className="w-full flex-1 space-y-4">
                <Skeleton className="h-14 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-6 w-2/3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ProfileContent
      profile={profile}
      onUpdate={handleUpdate}
      onMultiUpdate={handleMultiUpdate}
      onPhotoUpload={handlePhotoUpload}
    />
  );
}
