"use client";

import { useAuth } from "@/contex/AuthContex";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <main className="p-10">
        <div
          className="max-w-lg rounded-xl border
                     bg-white p-6 space-y-4
                     dark:bg-gray-900
                     dark:border-gray-700"
        >
          <h1 className="text-2xl font-bold">
            My Profile
          </h1>

          <p>User ID: {user?.id}</p>

          <p>Name: {user?.name}</p>

          <p>Email: {user?.email}</p>

          <p>Role: {user?.role}</p>
        </div>
      </main>
    </ProtectedRoute>
  );
}