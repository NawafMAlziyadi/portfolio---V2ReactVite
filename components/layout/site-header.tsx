"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { useActiveSection } from "@/hooks/use-active-section";

/** Extract the anchor id from a nav href, e.g. "/#about" → "about" */
function anchorId(href: string): string {
  const hash = href.split("#")[1];
  return hash ?? "";
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();

  function closeMobile() {
    setOpen(false);
  }

  function isActive(href: string): boolean {
    const id = anchorId(href);
    if (!id) {
      return activeSection === "home";
    }
    return activeSection === id;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMobile}
          className="heading-font shrink-0 text-base font-semibold tracking-tight text-foreground transition hover:text-accent"
        >
          Nawaf M. Alotaibi
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "relative rounded-full px-3 py-1.5 transition-colors duration-200",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-muted hover:text-foreground",
              ].join(" ")}
            >
              {isActive(item.href) && (
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-card ring-1 ring-border transition-all duration-300"
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex rounded-full border border-border p-2 text-foreground"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Toggle menu</span>
            <span className="flex flex-col gap-1">
              <span className="block h-0.5 w-5 bg-foreground" />
              <span className="block h-0.5 w-5 bg-foreground" />
              <span className="block h-0.5 w-5 bg-foreground" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
          role="dialog"
          aria-modal="false"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1 text-base font-semibold">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className={[
                  "rounded-lg px-3 py-2 transition-colors duration-200",
                  isActive(item.href)
                    ? "bg-card text-foreground"
                    : "text-muted hover:bg-card hover:text-foreground",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
