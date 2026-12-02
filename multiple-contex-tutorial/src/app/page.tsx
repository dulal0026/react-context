import Link from "next/link";
import CounterDisplay from "@/components/CounterDisplay";
import CounterButtons from "@/components/CounterButtons";

export default function HomePage() {
  return (
    <main className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">
        Home Page
      </h1>

      <div
        className="rounded-xl border p-6 space-y-4
                   bg-white dark:bg-gray-900
                   dark:border-gray-700"
      >
        <CounterDisplay />

        <CounterButtons />
      </div>

      <Link
        href="/counter"
        className="text-blue-600 dark:text-blue-400 underline"
      >
        Go to Context Demo
      </Link>
    </main>
  );
}