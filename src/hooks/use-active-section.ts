import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SECTION_IDS = ["about", "timeline", "projects", "skills", "resume", "contact"];

export function useActiveSection(): string {
  const [active, setActive] = useState<string>("home");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      setActive("");
      return;
    }

    const visible = new Set<string>();

    const update = () => {
      for (const id of SECTION_IDS) {
        if (visible.has(id)) {
          setActive(id);
          return;
        }
      }
      setActive("home");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        update();
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [location.pathname]);

  return active;
}
