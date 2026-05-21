import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { certifications, skillCategories } from "@/lib/site-content";

export function SkillsSection() {
  return (
    <MotionSection>
      <Section
        id="skills"
        eyebrow="Certifications & Skills"
        title="Technical profile"
        subtitle="Focused on systems integration, Vibe coding, and security — with hands-on enterprise delivery experience."
      >
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Skills
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {skillCategories.map((cat) => (
                  <Card key={cat.title} className="flex flex-col gap-4 p-5">
                    <h4 className="heading-font text-lg font-semibold">{cat.title}</h4>
                    <ul className="flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg bg-muted-bg px-2.5 py-1 text-sm font-medium text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Certifications
              </h3>
              <ul className="mt-4 space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    <Card className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="heading-font text-base font-semibold leading-snug">
                          {cert.title}
                        </h4>
                        {cert.date ? (
                          <span className="shrink-0 rounded-full bg-muted-bg px-2.5 py-1 text-xs font-semibold text-accent-strong">
                            {cert.date}
                          </span>
                        ) : null}
                      </div>
                      {cert.detail ? (
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {cert.detail}
                        </p>
                      ) : null}
                      {cert.issuer ? (
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent">
                          {cert.issuer}
                        </p>
                      ) : null}
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </MotionSection>
  );
}
