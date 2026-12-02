"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/contex/AuthContex";

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  const {
    isAuthenticated,
    isLoading,
    error,
    refreshUser,
  } = useAuth();

  useEffect(() => {
    if (
      !isLoading &&
      !isAuthenticated &&
      !error
    ) {
      router.replace("/login");
    }
  }, [
    isLoading,
    isAuthenticated,
    error,
    router,
  ]);

  if (isLoading) {
    return (
      <p className="p-6">
        Checking authentication...
      </p>
    );
  }

  if (!isAuthenticated && error) {
    return (
      <div className="space-y-4 p-6">

        <p className="text-red-500">
          {error}
        </p>

        <button
          onClick={refreshUser}
          className="rounded bg-blue-600
                     px-4 py-2 text-white"
        >
          Try Again
        </button>

      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}