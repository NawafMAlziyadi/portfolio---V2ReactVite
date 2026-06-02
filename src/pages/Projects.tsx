import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { PageMeta } from "@/components/layout/page-meta";
import { projects } from "@/lib/site-content";

export function ProjectsPage() {
  return (
    <div className="border-b border-border bg-background">
      <PageMeta
        title="Projects"
        description="Featured work in IoT security, SAP integrations, and cybersecurity experiences."
      />
      <MotionSection className="relative">
        <div className="mx-auto max-w-5xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent-strong">Projects</p>
          <h1 className="heading-font mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Selected work
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            End-to-end narratives across connected hardware, enterprise integration, and security
            work — built for clarity under real operational constraints.
          </p>
        </div>
      </MotionSection>

      <MotionSection>
        <Section
          id="projects-index"
          title="All projects"
          subtitle="Each card summarizes scope, stack, and focus so stakeholders can scan quickly."
          eyebrow="Portfolio"
        >
          <div className="grid gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.slug} className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="heading-font text-xl font-semibold tracking-tight">{project.title}</h2>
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
    </div>
  );
}
