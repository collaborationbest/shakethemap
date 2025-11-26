"use client";

import { useRouter } from "next/navigation";
import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { authService } from "@/features/auth/services/authService";
import type { LoginRequest, SignupEmployeeRequest, SignupProRequest } from "@/features/auth/types";
import type { User } from "@/types/users/user";

type AuthContextType = {
  user: User | null;
  login: (loginRequest: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  initiateGoogleAuth: () => Promise<void>;
  registerWithEmail: (signupEmployeeRequest: SignupEmployeeRequest) => Promise<void>;
  registerWithEmailPro: (signupProRequest: SignupProRequest) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        console.log("🔍 [useAuth] fetchUser");
        const me = await authService.getCurrentUserInClient();
        setUser(me);
      } catch (_err) {
        setUser(null);
      }
    };

    fetchUser();
  }, []);

  const initiateGoogleAuth = async () => {
    try {
      await authService.initiateGoogleAuth(); // ✅ utilise ta lib
    } catch (error) {
      console.error("Erreur de connexion", error);
      throw error;
    }
  };

  const login = async (loginRequest: LoginRequest) => {
    try {
      const res = await authService.login(loginRequest); // ✅ utilise ta lib
      setUser({
        id: res.user.id,
        email: res.user.email,
        role: res.user.role,
        profile: (res.user as any).profile,
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Erreur de connexion", error);
      throw error;
    }
  };

  const registerWithEmail = async (signupEmployeeRequest: SignupEmployeeRequest) => {
    try {
      const res = await authService.registerEmployee(signupEmployeeRequest); // ✅ utilise ta lib
      setUser({
        id: res.user.id,
        email: res.user.email,
        role: res.user.role,
        profile: (res.user as any).profile,
      });
    } catch (error) {
      console.error("Erreur d'inscription : ", error);
      throw error;
    }
  };

  const registerWithEmailPro = async (signupProRequest: SignupProRequest) => {
    try {
      const res = await authService.registerPro(signupProRequest);
      setUser({
        id: res.user.id,
        email: res.user.email,
        role: res.user.role,
        profile: (res.user as any).profile,
      });
      router.push("/r/create-offer");
    } catch (error) {
      console.error("Erreur d'inscription pro : ", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn("Erreur lors du logout (ignorée)", error);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, initiateGoogleAuth, registerWithEmail, registerWithEmailPro }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
};
