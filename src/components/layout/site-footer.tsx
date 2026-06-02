import { siteIdentity, contactLinks } from "@/lib/site-content";

function FooterIcon({ name }: { name: (typeof contactLinks)[number]["icon"] }) {
  const cls = "h-4 w-4";

  if (name === "mail") {
    return (
      <svg className={cls} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v12H4z M4 8l8 6 8-6" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg className={cls} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5H12v2h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.31 2.4 4.31 5.52V23h-4.2v-6.1c0-1.46-.03-3.34-2.04-3.34-2.04 0-2.35 1.6-2.35 3.25V23h-4.2V8.5z" />
      </svg>
    );
  }

  return null;
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socialLinks = contactLinks.filter((c) => c.icon === "mail" || c.icon === "linkedin");

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="heading-font text-lg font-semibold text-foreground">
              {siteIdentity.name}
            </p>
            <p className="mt-1 max-w-xs text-sm text-muted">{siteIdentity.title}</p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  {...(link.icon === "linkedin"
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/60 text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent hover:shadow-[0_0_8px_rgba(93,163,245,0.2)]"
                >
                  <FooterIcon name={link.icon} />
                </a>
              ) : null
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="text-xs text-muted/60">
            © {year} {siteIdentity.name}. Built with Vite + React.
          </p>
        </div>
      </div>
    </footer>
  );
}
