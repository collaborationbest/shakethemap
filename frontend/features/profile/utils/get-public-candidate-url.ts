import { generateSlug } from "@/lib/utils/slug";
import type { Profile } from "../types/profile";
import type { PublicProfile } from "../types/public-profile";

export function getPublicCandidateUrl(profile: Profile | PublicProfile): string {
  if (!profile.id) {
    return "";
  }
  const slug = generateSlug(`${profile.firstName ?? ""}-${profile.lastName ?? ""}`, profile.id);
  return `/people/${slug}`;
}
