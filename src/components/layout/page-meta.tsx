import { useEffect } from "react";
import { siteIdentity } from "@/lib/site-content";

type PageMetaProps = {
  title: string;
  description?: string;
};

export function PageMeta({ title, description }: PageMetaProps) {
  const fullTitle = `${title} · ${siteIdentity.name}`;

  useEffect(() => {
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (description) {
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    return () => {
      document.title = `${siteIdentity.name} · Systems Integration Development`;
    };
  }, [fullTitle, description]);

  return null;
}
