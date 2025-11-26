import { getPublicProfile } from "@/features/profile/api/get-public-profile";
import { updateProfile } from "@/features/profile/api/update-profile";
import { getCandidatesNearMe } from "../api/get-candidate-near-me";
import { getProfile } from "../api/get-profile";
import { uploadPhoto } from "../api/upload-photo";
import type { Profile } from "../types/profile";
import type { PublicProfile } from "../types/public-profile";

export const profileService = {
  updateProfile: async (dto: Profile): Promise<Profile> => {
    return await updateProfile(dto);
  },
  getProfile: async (): Promise<Profile> => {
    return await getProfile();
  },
  getPublicProfile: async (candidateId: string): Promise<PublicProfile> => {
    return await getPublicProfile(candidateId);
  },
  uploadPhoto: async (file: File): Promise<string> => {
    const photoUrl = await uploadPhoto(file);
    return photoUrl;
  },
  getCandidatesNearMe: async (): Promise<PublicProfile[]> => {
    return await getCandidatesNearMe();
  },
};
