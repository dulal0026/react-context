"use client";

import {
  useState,
  type FormEvent,
} from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/contex/AuthContex";

export default function LoginPage() {
  const router = useRouter();

  const {
    login,
    isLoading,
    isSubmitting,
    error,
  } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const success = await login(
      email,
      password
    );

    if (success) {
      router.replace("/profile");
    }
  };

  return (
    <main className="mx-auto max-w-md p-6">

      <h1 className="mb-6 text-3xl font-bold">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div>
          <label
            htmlFor="email"
            className="mb-2 block"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            className="w-full rounded-lg
                       border p-3"
            disabled={isSubmitting}
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            className="w-full rounded-lg
                       border p-3"
            disabled={isSubmitting}
            required
          />
        </div>

        {error && (
          <p
            role="alert"
            className="text-red-500"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading || isSubmitting}
          className="w-full rounded-lg
                     bg-blue-600 p-3
                     text-white
                     disabled:opacity-50"
        >
          {isSubmitting
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

      <div className="mt-6 rounded-lg
                      border p-4 text-sm">

        <p className="font-bold">
          Demo Account
        </p>

        <p>Email: admin@example.com</p>

        <p>Password: 123456</p>

      </div>

    </main>
  );
}