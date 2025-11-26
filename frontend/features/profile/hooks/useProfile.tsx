"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { profileService } from "@/features/profile/services/profileService";
import type { Profile } from "@/features/profile/types/profile";
import type { PublicProfile } from "@/features/profile/types/public-profile";
import { UserRole } from "@/types/users/userRole";
import { useAuth } from "../../auth/hooks/useAuth";

type ProfileContextType = {
  profile: Profile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  updateProfile: (newProfile: Partial<Profile>) => Promise<void>;
  getPublicProfile: (slug: string) => Promise<PublicProfile | null>;
  uploadPhoto: (file: File) => Promise<string | null>;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    try {
      setLoading(true);
      const data = await profileService.getProfile();
      setProfile(data);
    } catch (error) {
      console.error("Erreur lors de la récupération du profil :", error);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === UserRole.EMPLOYEE) {
      void refreshProfile();
    }
  }, [refreshProfile, user]);

  const updateProfile = useCallback(async (newProfile: Partial<Profile>) => {
    const updatedProfile = await profileService.updateProfile(newProfile as Profile);
    setProfile(updatedProfile);
  }, []);

  const getPublicProfile = useCallback(async (slug: string) => {
    return await profileService.getPublicProfile(slug);
  }, []);

  const uploadPhoto = useCallback(
    async (file: File) => {
      const photoUrl = await profileService.uploadPhoto(file);
      if (profile) {
        setProfile({ ...profile, picture: photoUrl });
      }
      return photoUrl;
    },
    [profile],
  );

  return (
    <ProfileContext.Provider
      value={{ profile, loading, refreshProfile, updateProfile, getPublicProfile, uploadPhoto }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile doit être utilisé dans un ProfileProvider");
  }
  return context;
};
