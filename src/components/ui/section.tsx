import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title?: string;
  eyebrow?: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ id, title, eyebrow, subtitle, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id ?? "section"}-heading` : undefined}
      className="scroll-mt-28 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <header className="mb-12 max-w-2xl space-y-3">
            {eyebrow && (
              <p className="text-sm font-medium tracking-wide text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 id={`${id ?? "section"}-heading`} className="heading-font text-3xl tracking-tight sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg leading-relaxed text-muted">{subtitle}</p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
