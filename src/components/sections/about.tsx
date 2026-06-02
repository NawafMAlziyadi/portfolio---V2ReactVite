import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { about } from "@/lib/site-content";

export function AboutSection() {
  return (
    <MotionSection>
      <Section id="about" eyebrow="About" title="Who I am">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
            {about.paragraphs.map((p, index) => (
              <p key={index}>{p}</p>
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">Focus areas</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.interests.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground/85 transition-colors duration-200 hover:border-accent/30 hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </MotionSection>
  );
}
