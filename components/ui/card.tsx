import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:border-accent/40 hover:shadow-[0_0_0_1px_rgba(147,143,246,0.12)] dark:hover:shadow-none ${className}`}
    >
      {children}
    </div>
  );
}
