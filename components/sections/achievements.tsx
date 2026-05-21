import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { achievements, certifications } from "@/lib/site-content";

export function AchievementsSection() {
  return (
    <MotionSection>
      <Section
        id="achievements"
        eyebrow="Highlights"
        title="Achievements & certifications"
        subtitle="Key milestones from my academic journey, enterprise work, and professional certifications."
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Achievements</h3>
            <ul className="mt-4 space-y-4">
              {achievements.map((a) => (
                <li key={a.title}>
                  <Card className="border-border/90 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="heading-font text-base font-semibold leading-snug">{a.title}</p>
                      {a.date ? (
                        <span className="shrink-0 text-xs font-medium text-accent-strong">{a.date}</span>
                      ) : null}
                    </div>
                    {a.detail ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted">{a.detail}</p>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Certifications</h3>
            <ul className="mt-4 space-y-4">
              {certifications.map((c) => (
                <li key={c.title}>
                  <Card className="border-border/90 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="heading-font text-base font-semibold leading-snug">{c.title}</p>
                      {c.date ? (
                        <span className="shrink-0 text-xs font-medium text-accent-strong">{c.date}</span>
                      ) : null}
                    </div>
                    {c.detail ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted">{c.detail}</p>
                    ) : null}
                    {c.issuer ? (
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent">
                        {c.issuer}
                      </p>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </MotionSection>
  );
}
