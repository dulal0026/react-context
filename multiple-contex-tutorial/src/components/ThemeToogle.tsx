"use client";

import { useTheme } from "@/contex/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="rounded-lg border px-4 py-2
                 bg-gray-100 text-gray-900
                 dark:bg-gray-800 dark:text-white
                 dark:border-gray-700"
    >
      {theme === "light"
        ? "🌙 Dark Mode"
        : "☀️ Light Mode"}
    </button>
  );
}