/** CV file in `public/nawaf-alotaibi-resume.pdf` */
export const RESUME_PATH = "/nawaf-alotaibi-resume.pdf" as const;
export const RESUME_DOWNLOAD_NAME = "Nawaf-Alotaibi-CV.pdf" as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Projects", href: "/#projects" },
  { label: "Certifications & Skills", href: "/#skills" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Set in Vercel / `.env.local` for absolute OG and sitemap URLs */
export function getSiteUrl(): string {
  if (typeof process.env.NEXT_PUBLIC_SITE_URL === "string" && process.env.NEXT_PUBLIC_SITE_URL.length > 0) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}
