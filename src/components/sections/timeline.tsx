import { motion, useReducedMotion } from "framer-motion";
import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { timeline } from "@/lib/site-content";

export function TimelineSection() {
  const reduce = useReducedMotion();

  return (
    <MotionSection>
      <Section
        id="timeline"
        eyebrow="Journey"
        title="Career timeline"
        subtitle="Professional experience building enterprise integrations at NCGR."
      >
        <ul className="space-y-10 sm:space-y-12">
          {timeline.map((entry, index) => (
            <motion.li
              key={entry.year}
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-x-10 sm:gap-y-0"
            >
              <div className="sm:pt-0.5">
                <span className="inline-flex min-w-[11.5rem] max-w-full items-center justify-center rounded-full border border-border bg-card px-4 py-2.5 text-center text-xs font-bold leading-snug text-accent">
                  {entry.label}
                </span>
              </div>

              <div className="min-w-0 sm:border-l sm:border-border sm:pl-8">
                <p className="text-lg font-semibold leading-snug text-foreground">{entry.summary}</p>
                {entry.items && entry.items.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent/60">
                    {entry.items.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </motion.li>
          ))}
        </ul>
      </Section>
    </MotionSection>
  );
}
