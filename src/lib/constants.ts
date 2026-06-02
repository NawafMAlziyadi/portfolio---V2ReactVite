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

/** Set in Vercel / `.env` as VITE_SITE_URL (no trailing slash) */
export function getSiteUrl(): string {
  const url = import.meta.env.VITE_SITE_URL;
  if (typeof url === "string" && url.length > 0) {
    return url.replace(/\/$/, "");
  }
  return "http://localhost:5173";
}
