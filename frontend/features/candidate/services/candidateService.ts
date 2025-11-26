import { updateCandidate } from "../api/update-candidate";

export const candidateService = {
  updateCandidate: async (email: string, phone: string, birthDate: string) => {
    return await updateCandidate(email, phone, birthDate);
  },
};
