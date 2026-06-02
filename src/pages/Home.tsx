import { useEffect } from "react";
import { AboutSection } from "@/components/sections/about";
import { ContactLinksSection } from "@/components/sections/contact-links";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects-grid";
import { ResumeTeaserSection } from "@/components/sections/resume-teaser";
import { SkillsSection } from "@/components/sections/skills";
import { TimelineSection } from "@/components/sections/timeline";
import { featuredProjects } from "@/lib/site-content";

export function HomePage() {
  const projects = featuredProjects();

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, []);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <ProjectsSection projects={projects} />
      <SkillsSection />
      <ResumeTeaserSection />
      <ContactLinksSection />
    </>
  );
}
