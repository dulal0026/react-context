"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import ThemeToggle from "@/components/ThemeToogle";
import CartBadge from "@/components/CartBadge";

import { useAuth } from "@/contex/AuthContex";

export default function Header() {
  const router = useRouter();

  const {
    user,
    isAuthenticated,
    isLoading,
    isSubmitting,
    error,
    logout,
  } = useAuth();

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      router.replace("/login");
    }
  };

  return (
    <header className="flex flex-wrap
                       items-center justify-between
                       gap-4 border-b p-4
                       bg-white dark:bg-gray-900
                       dark:border-gray-700">

      <Link href="/" className="text-xl font-bold">
        React Context
      </Link>

      <nav className="flex flex-wrap
                      items-center gap-4">

        <Link href="/">Home</Link>

        <Link href="/context-demo">
          Counter
        </Link>

        <Link href="/products">
          Products
        </Link>

        <Link href="/context-status">
          Context Status
        </Link>

        <CartBadge />

        {isLoading ? (
          <span>Checking session...</span>
        ) : isAuthenticated ? (
          <>
            <Link href="/profile">
              {user?.name}
            </Link>

            <button
              onClick={handleLogout}
              disabled={isSubmitting}
              className="rounded bg-red-600
                         px-4 py-2 text-white
                         disabled:opacity-50"
            >
              {isSubmitting
                ? "Logging out..."
                : "Logout"}
            </button>

            {error && (
              <span
                role="alert"
                className="text-sm text-red-500"
              >
                {error}
              </span>
            )}
          </>
        ) : (
          <Link
            href="/login"
            className="rounded bg-blue-600
                       px-4 py-2 text-white"
          >
            Login
          </Link>
        )}

        <ThemeToggle />

      </nav>
    </header>
  );
}