"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { UserRole } from "@/types/users/userRole";
import { recruiterService } from "../services/recruiterService";
import type { Recruiter } from "../types/recruiter";

type RecruiterContextType = {
  recruiter: Recruiter | null;
  loading: boolean;
};

const RecruiterContext = createContext<RecruiterContextType | undefined>(undefined);

export const RecruiterProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [recruiter, setRecruiter] = useState<Recruiter | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshRecruiter = useCallback(async () => {
    try {
      setLoading(true);
      const data = await recruiterService.getRecruiter();
      setRecruiter(data);
    } catch (error) {
      console.error("Erreur lors de la récupération du profil :", error);
      setRecruiter(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === UserRole.PRO) {
      void refreshRecruiter();
    }
  }, [refreshRecruiter, user]);

  return (
    <RecruiterContext.Provider value={{ recruiter, loading }}>{children}</RecruiterContext.Provider>
  );
};

export const useRecruiter = () => {
  const context = useContext(RecruiterContext);
  if (!context) {
    throw new Error("useRecruiter doit être utilisé dans un RecruiterProvider");
  }
  return context;
};
