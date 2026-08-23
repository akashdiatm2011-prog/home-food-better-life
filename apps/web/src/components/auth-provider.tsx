"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { getUserProfile, type UserProfile } from "@/lib/auth";

type AuthState = {
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, profile: null, isLoading: true, error: null });

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setState({
        user: null,
        profile: null,
        isLoading: false,
        error: "Firebase is not configured for this environment.",
      });
      return;
    }

    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setState({ user: null, profile: null, isLoading: false, error: null });
        return;
      }

      try {
        const profile = await getUserProfile(user);
        setState({
          user,
          profile,
          isLoading: false,
          error: profile ? null : "This account does not have a FoodFlow profile.",
        });
      } catch {
        setState({ user, profile: null, isLoading: false, error: "We could not load your account profile." });
      }
    });
  }, []);

  const value = useMemo(() => state, [state]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
