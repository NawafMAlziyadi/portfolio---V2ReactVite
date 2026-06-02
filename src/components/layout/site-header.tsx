import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { useActiveSection } from "@/hooks/use-active-section";

function anchorId(href: string): string {
  const hash = href.split("#")[1];
  return hash ?? "";
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();
  const location = useLocation();
  const onHome = location.pathname === "/";
  const reduce = useReducedMotion();

  function closeMobile() {
    setOpen(false);
  }

  function isActive(href: string): boolean {
    if (!onHome) {
      return href === location.pathname;
    }
    const id = anchorId(href);
    if (!id) {
      return activeSection === "home";
    }
    return activeSection === id;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.04] bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMobile}
          className="heading-font shrink-0 text-base font-semibold tracking-tight text-foreground transition-colors duration-200 hover:text-accent"
        >
          Nawaf M. Alotaibi
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={[
                "relative rounded-full px-3 py-1.5 transition-colors duration-200",
                isActive(item.href) ? "text-foreground" : "text-muted hover:text-foreground",
              ].join(" ")}
            >
              {isActive(item.href) && (
                reduce ? (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-card ring-1 ring-border"
                  />
                ) : (
                  <motion.span
                    aria-hidden
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-card ring-1 ring-border"
                    transition={{ type: "spring", stiffness: 380, damping: 36 }}
                  />
                )
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex rounded-full border border-border bg-card/60 p-2 text-foreground transition-colors hover:border-accent/40 hover:text-accent"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Toggle menu</span>
            <span className="flex flex-col gap-[5px]">
              <span
                className={`block h-0.5 w-5 bg-current origin-center transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current origin-center transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={reduce ? undefined : { opacity: 0, y: -8, height: 0 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, height: "auto" }}
            exit={reduce ? undefined : { opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="false"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-4 py-4 text-base font-semibold">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className={[
                    "rounded-xl px-3 py-2.5 transition-colors duration-200",
                    isActive(item.href)
                      ? "bg-card text-foreground ring-1 ring-border"
                      : "text-muted hover:bg-card/60 hover:text-foreground",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
