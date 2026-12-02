"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

import type { User } from "@/types/user";

import { ApiError } from "@/services/api-client";

import {
  loginUser,
  logoutUser,
  getCurrentUser,
} from "@/services/auth-api";

interface AuthContextType {
  user: User | null;

  isAuthenticated: boolean;

  isLoading: boolean;

  isSubmitting: boolean;

  error: string | null;

  login: (
    email: string,
    password: string
  ) => Promise<boolean>;

  logout: () => Promise<boolean>;

  refreshUser: () => Promise<void>;
}

const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  );

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  // Restore authentication session
  const refreshUser = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const currentUser =
        await getCurrentUser();

      setUser(currentUser);
    } catch (error: unknown) {
      setUser(null);

      if (
        error instanceof ApiError &&
        error.status === 401
      ) {
        // No active session
        setError(null);
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "Failed to restore session"
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Restore session when provider mounts
  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  // Login
  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);

    try {
      const loggedInUser =
        await loginUser(email, password);

      setUser(loggedInUser);

      return true;
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : "Login failed"
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Logout
  const logout = async (): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);

    try {
      await logoutUser();

      setUser(null);

      return true;
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : "Logout failed"
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        isSubmitting,
        error,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}