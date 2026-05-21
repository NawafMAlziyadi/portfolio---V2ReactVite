import { AboutSection } from "@/components/sections/about";
import { ContactLinksSection } from "@/components/sections/contact-links";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects-grid";
import { ResumeTeaserSection } from "@/components/sections/resume-teaser";
import { SkillsSection } from "@/components/sections/skills";
import { TimelineSection } from "@/components/sections/timeline";
import { featuredProjects } from "@/lib/site-content";

export default function Home() {
  const projects = featuredProjects();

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
