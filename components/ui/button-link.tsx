import Link from "next/link";
import type { ReactNode } from "react";
import { RESUME_DOWNLOAD_NAME, RESUME_PATH } from "@/lib/constants";

type Variant = "primary" | "secondary" | "ghost";

type ButtonLinkProps =
  | {
      href: string;
      external?: boolean;
      children: ReactNode;
      variant?: Variant;
      className?: string;
    }
  | {
      href: string;
      external: true;
      children: ReactNode;
      variant?: Variant;
      className?: string;
    };

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground hover:bg-accent-strong shadow-sm hover:shadow-md",
  secondary:
    "border border-border bg-card/70 text-foreground hover:border-accent-strong/55 hover:bg-card",
  ghost: "text-muted hover:bg-card hover:text-foreground",
};

export function ButtonLink(props: ButtonLinkProps) {
  const { href, children, variant = "primary", className = "", external } = props;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  if (href.endsWith(".pdf") || href.endsWith(".png")) {
    const downloadName = href === RESUME_PATH ? RESUME_DOWNLOAD_NAME : true;
    return (
      <a href={href} download={downloadName} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
