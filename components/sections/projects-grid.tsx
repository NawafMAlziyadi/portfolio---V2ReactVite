import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import type { Project } from "@/lib/site-content";

export function ProjectsSection({ projects }: { projects: readonly Project[] }) {
  return (
    <MotionSection>
      <Section
        id="projects"
        eyebrow="Work"
        title="Featured projects"
        subtitle="High-signal efforts across IoT, Systems integration, and Cybersecurity experiences."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.slug} className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="heading-font text-xl font-semibold tracking-tight">{project.title}</h3>
              </div>
              <p className="mt-4 flex-1 leading-relaxed text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-muted-bg px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-foreground/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {project.focus && project.focus.length > 0 ? (
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Focus</p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/90">
                    {project.focus.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Section>
    </MotionSection>
  );
}
