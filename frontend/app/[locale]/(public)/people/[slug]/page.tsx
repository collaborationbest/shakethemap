"use client";

import { useParams } from "next/navigation";
import { PublicProfilePage } from "@/features/profile/components/PublicProfilePage";
import { extractIdFromSlug } from "@/lib/utils/slug";
export default function Page() {
  const params = useParams();
  const slug = params?.slug as string;
  const profileId = extractIdFromSlug(slug);
  return <PublicProfilePage profileId={profileId} />;
}
