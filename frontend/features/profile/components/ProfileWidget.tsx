"use client";

import { Edit, User } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Profile } from "@/features/profile/types/profile";
import { getDisplayName } from "@/lib/utils/format-name";
import { getPublicCandidateUrl } from "../utils/get-public-candidate-url";

interface ProfileWidgetProps {
  profile: Profile | null;
  userRole: string;
  loading: boolean;
}

export function ProfileWidget({ profile, userRole, loading }: ProfileWidgetProps) {
  const t = useTranslations("ClientDashboard");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const router = useRouter();

  const handleViewPublicProfile = () => {
    if (!profile) return;
    router.push(getPublicCandidateUrl(profile));
  };

  const handleViewEditProfile = () => {
    router.push("/profile");
  };

  useEffect(() => {
    setImageUrl(
      profile?.picture
        ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${profile?.picture}`
        : "/icon-profile-default-navbar.svg",
    );
  }, [profile?.picture]);

  return (
    <Card className="flex h-full min-h-[280px] flex-col md:h-[400px]">
      <CardHeader className="flex-shrink-0 px-3 pt-3 pb-2 md:px-4 md:pt-4">
        <CardTitle className="font-semibold text-base md:text-lg">{t("profile.title")}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between overflow-hidden px-3 pb-3 md:px-4 md:pb-4">
        {/* Profile Photo and User Name */}
        <div className="flex flex-shrink-0 items-center gap-3 md:justify-center md:gap-4">
          <div className="relative flex-shrink-0">
            <Image
              src={imageUrl || "/icon-profile-default-navbar.svg"}
              alt="Profile"
              width={100}
              height={100}
              className="h-16 w-16 rounded-full object-cover md:h-24 md:w-24 lg:h-32 lg:w-32"
            />
          </div>

          <div className="min-w-0 flex-1 md:flex-none">
            <h3 className="mb-1 truncate font-semibold text-gray-900 text-sm md:text-base">
              {loading
                ? t("profile.loading")
                : getDisplayName(profile) || t("profile.placeholder_name")}
            </h3>
            <p className="truncate text-gray-600 text-xs">
              {userRole || t("profile.default_title")}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3 w-full space-y-2 md:mt-0">
          <Button
            onClick={handleViewPublicProfile}
            className="flex w-full items-center justify-center gap-2 bg-[#FFED00] py-2 text-xs md:text-sm"
            variant="outline"
          >
            <User className="h-3 w-3" />
            <span className="truncate">{t("profile.view_public_profile")}</span>
          </Button>

          <Button
            onClick={handleViewEditProfile}
            className="flex w-full items-center justify-center gap-2 py-2 text-xs md:text-sm"
            variant="ghost"
          >
            <Edit className="h-3 w-3" />
            <span className="truncate">{t("profile.edit_profile")}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
