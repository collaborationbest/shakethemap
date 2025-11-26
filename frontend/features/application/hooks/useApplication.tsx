import { useState } from "react";
import { applicationService } from "../services/applicationService";
import { useCandidateApplicationStore } from "../store/candidateApplicationStore";

const useApplication = () => {
  const { setApplications: setCandidateApplications } = useCandidateApplicationStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchApplications() {
    setLoading(true);
    try {
      const data = await applicationService.getMyApplications();
      setCandidateApplications(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du chargement des candidatures");
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteApplication = async (
    applicationId: string,
    offerId: string,
    message: string,
  ) => {
    try {
      const res = await applicationService.cancel(applicationId, offerId, message);

      if (res) {
        fetchApplications();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur lors de la suppression de la candidature",
      );
    }
  };

  return {
    loading,
    error,
    fetchApplications,
    handleDeleteApplication,
  };
};

export default useApplication;
