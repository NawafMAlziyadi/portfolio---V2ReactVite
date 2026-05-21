"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  function toggle() {
    setTheme(isDark ? "light" : "dark");
  }

  const label =
    resolvedTheme === undefined
      ? "Theme"
      : isDark
        ? "Light"
        : "Dark";

  return (
    <button
      type="button"
      onClick={toggle}
      suppressHydrationWarning
      aria-label={
        resolvedTheme === undefined
          ? "Toggle color theme"
          : `Switch to ${isDark ? "light" : "dark"} theme`
      }
      className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted transition hover:border-accent/50 hover:text-foreground"
    >
      {label}
    </button>
  );
}
