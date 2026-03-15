"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { onIdTokenChanged, signOut, type User } from "firebase/auth";

import { clearSessionCookie, syncSessionCookie } from "@/lib/auth/client";
import { getClientAuth, getFirebaseClientConfigError } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  authAvailable: boolean;
  authError: string | null;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const auth = getClientAuth();
      const unsubscribe = onIdTokenChanged(auth, async (nextUser) => {
        setUser(nextUser);
        setLoading(false);
        setAuthError(null);

        try {
          if (nextUser) {
            await syncSessionCookie(nextUser);
          } else {
            await clearSessionCookie();
          }
        } catch (error) {
          console.error("Failed to synchronize auth session:", error);
        }
      });

      return unsubscribe;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : getFirebaseClientConfigError() ||
            "Firebase Auth is not configured for this environment.";

      console.error("Failed to initialize Firebase Auth:", error);
      setAuthError(message);
      setUser(null);
      setLoading(false);
    }

    return undefined;
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    authAvailable: !authError,
    authError,
    logout: async () => {
      if (authError) {
        await clearSessionCookie().catch(() => undefined);
        setUser(null);
        return;
      }

      const auth = getClientAuth();
      await signOut(auth);
      await clearSessionCookie();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
