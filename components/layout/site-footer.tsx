import { siteIdentity } from "@/lib/site-content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="heading-font text-lg font-semibold">{siteIdentity.name}</p>
        <p className="mt-1 max-w-sm text-sm text-muted">{siteIdentity.title}</p>
        <p className="mt-6 text-xs text-muted">
          © {year} {siteIdentity.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
