"use client";

import { Dashboard } from "@/features/profile/components/Dashboard";
import { DashboardSkeleton } from "@/features/profile/components/DashboardSkeleton";
import { useProfile } from "@/features/profile/hooks/useProfile";

export default function ClientDashboard() {
  const { profile } = useProfile();
  if (profile === null) {
    return <DashboardSkeleton />;
  }

  return <Dashboard profile={profile} />;
}
