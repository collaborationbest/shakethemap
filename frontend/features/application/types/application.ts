import type { Offer } from "@/features/offer/types/offer";
import type { Profile } from "@/features/profile/types/profile";
import type { Recruiter } from "@/features/recruiter/types/recruiter";
import type { ApplicationStatus } from "./application-status";

export interface Application {
  id: string;
  status: ApplicationStatus;
  firstMessage?: string;
  createdAt: string;
  updatedAt: string;
  candidate: Profile;
  offer: Offer;
  recruiter: Recruiter;
}
