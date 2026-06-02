import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { contactLinks } from "@/lib/site-content";

function Icon({ name }: { name: (typeof contactLinks)[number]["icon"] }) {
  const common = "h-5 w-5 shrink-0";

  if (name === "mail") {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor">
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6h16v12H4z M4 8l8 6 8-6"
        />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5H12v2h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.31 2.4 4.31 5.52V23h-4.2v-6.1c0-1.46-.03-3.34-2.04-3.34-2.04 0-2.35 1.6-2.35 3.25V23h-4.2V8.5z" />
      </svg>
    );
  }

  if (name === "github") {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.43 7.86 10.96.58.1.79-.25.79-.56 0-.28-.01-1.03-.02-2.03-3.18.69-3.85-1.53-3.85-1.53-.52-1.31-1.28-1.66-1.28-1.66-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.72 1.26 3.38.96.1-.75.41-1.26.74-1.55-2.54-.29-5.2-1.27-5.2-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.47.11-3.07 0 0 .96-.31 3.16 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.62 1.6.23 2.78.12 3.07.74.8 1.18 1.82 1.18 3.07 0 4.39-2.67 5.35-5.22 5.64.41.36.78 1.08.78 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.67.8.55A10.49 10.49 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    );
  }

  return (
    <svg className={common} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor">
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.6 3.5h10.8c.94 0 1.7.76 1.7 1.7v13.6c0 .94-.76 1.7-1.7 1.7H6.6c-.94 0-1.7-.76-1.7-1.7V5.2c0-.94.76-1.7 1.7-1.7z"
      />
      <path strokeWidth="1.5" strokeLinecap="round" d="M10.2 5.2h3.6M9.1 18.3h5.8" />
    </svg>
  );
}

function ContactCard({ c }: { c: (typeof contactLinks)[number] }) {
  const inner = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted-bg text-muted transition-colors duration-200 group-hover:text-accent">
        <Icon name={c.icon} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{c.label}</p>
        <p className="mt-1 font-medium text-foreground/85 transition-colors duration-200 group-hover:text-foreground">
          {c.value}
        </p>
      </div>
    </>
  );

  const cardClass =
    "group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-accent/20";

  if (c.href) {
    return (
      <a
        href={c.href}
        className={cardClass}
        {...(c.icon === "linkedin" || c.icon === "github"
          ? { target: "_blank", rel: "noopener noreferrer" as const }
          : {})}
      >
        {inner}
      </a>
    );
  }

  return <div className={cardClass.replace(" hover:border-accent/20", "")}>{inner}</div>;
}

export function ContactLinksSection() {
  const top = contactLinks.slice(0, 2);
  const rest = contactLinks.slice(2);

  return (
    <MotionSection>
      <Section
        id="contact"
        eyebrow="Contact"
        title="Let's connect"
        subtitle="Feel free to reach out for collaborations, opportunities, or just to connect."
      >
        <div className="space-y-4">
          {/* First row — two cards side by side */}
          <ul className="grid gap-4 sm:grid-cols-2">
            {top.map((c) => (
              <li key={c.label}>
                <ContactCard c={c} />
              </li>
            ))}
          </ul>

          {/* Remaining cards — centred below */}
          {rest.length > 0 && (
            <ul className="flex justify-center gap-4">
              {rest.map((c) => (
                <li key={c.label} className="w-full sm:w-[calc(50%-8px)]">
                  <ContactCard c={c} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    </MotionSection>
  );
}
