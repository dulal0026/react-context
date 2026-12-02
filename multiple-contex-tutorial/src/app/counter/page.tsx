import Link from "next/link";
import CounterDisplay from "@/components/CounterDisplay";
import CounterButtons from "@/components/CounterButtons";

export default function ContextDemoPage() {
  return (
    <main className="p-10 space-y-6">
      <h1 className="text-2xl font-bold">
        Context Demo Page
      </h1>

      <CounterDisplay />

      <CounterButtons />

      <Link
        href="/"
        className="text-blue-600 underline"
      >
        Back to Home
      </Link>
    </main>
  );
}