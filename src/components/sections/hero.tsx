import { motion, useReducedMotion } from "framer-motion";
import { RESUME_PATH } from "@/lib/constants";
import { hero } from "@/lib/site-content";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {reduce ? (
          <HeroInner />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroInner />
          </motion.div>
        )}
      </div>
    </section>
  );
}

function HeroInner() {
  return (
    <div className="flex flex-col-reverse items-start gap-10 sm:flex-row sm:items-center sm:gap-16">
      {/* Text content */}
      <div className="flex-1 space-y-7">
        {/* Name */}
        <h1 className="heading-font text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
          {hero.name}
        </h1>

        {/* Role */}
        <p className="text-base font-medium text-accent">{hero.title}</p>

        {/* Headline */}
        <p className="max-w-[520px] text-lg leading-relaxed text-foreground/70">
          {hero.headline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/#projects">View projects</ButtonLink>
          <ButtonLink href={RESUME_PATH} variant="secondary">
            Download resume
          </ButtonLink>
          <ButtonLink href="/#contact" variant="secondary">
            Contact me
          </ButtonLink>
        </div>
      </div>

      {/* Profile photo */}
      <div className="shrink-0">
        <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-border bg-card shadow-sm sm:h-52 sm:w-52">
          <img
            src="/profile.png"
            alt={`${hero.name} — profile photo`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
