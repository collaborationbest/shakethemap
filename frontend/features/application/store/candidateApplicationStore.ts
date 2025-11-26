import { create } from "zustand";
import type { Application } from "../types/application";

interface CandidateApplicationState {
  applications: Application[];
  setApplications: (applications: Application[]) => void;
}

export const candidateApplicationStoreDefaultValues = {
  applications: [],
};

export const useCandidateApplicationStore = create<CandidateApplicationState>()((set) => ({
  applications: candidateApplicationStoreDefaultValues.applications,
  setApplications: (applications) => set({ applications }),
}));
