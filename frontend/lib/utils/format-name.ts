import type { Profile } from "@/features/profile/types/profile";

export const getDisplayName = (profile: Profile | null) => {
  if (!profile) return "";
  return `${profile?.firstName} ${profile?.lastName}`.trim() || "";
};
