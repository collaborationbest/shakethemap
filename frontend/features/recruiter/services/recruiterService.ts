import { deleteAccount } from "../api/delete-account";
import { getRecruiter } from "../api/get-recruiter";
import { getRecruiterDetails } from "../api/get-recruiter-details";
import { updateRecruiterEmail } from "../api/update-recruiter-email";
import { updatePassword } from "../api/update-recruiter-password";

export const recruiterService = {
  getRecruiter: async () => {
    return await getRecruiter();
  },

  updatePassword: async (currentPassword: string, newPassword: string) => {
    return await updatePassword(currentPassword, newPassword);
  },

  // get recruiter details
  getRecruiterDetails: async () => {
    return await getRecruiterDetails();
  },

  updateRecruiterEmail: async (email: string) => {
    return await updateRecruiterEmail(email);
  },

  deleteAccount: async () => {
    return await deleteAccount();
  },
};
