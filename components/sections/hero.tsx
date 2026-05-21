"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { RESUME_PATH } from "@/lib/constants";
import { hero } from "@/lib/site-content";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-24 pt-14 sm:pb-28 sm:pt-20">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-48 h-[28rem] bg-[radial-gradient(ellipse_at_top,_rgba(147,143,246,0.14),transparent_52%),radial-gradient(ellipse_at_top,_rgba(56,159,246,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {reduce ? (
          <HeroInner />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
      <div className="flex-1 space-y-8">
        <h1 className="heading-font text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
          {hero.name}
        </h1>
        <p className="text-lg leading-relaxed text-muted sm:text-xl">{hero.title}</p>
        <p className="text-lg leading-relaxed text-foreground/90">{hero.headline}</p>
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

      <div className="shrink-0">
        <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-border bg-card shadow-lg ring-2 ring-accent/20 sm:h-52 sm:w-52">
          <Image
            src="/profile.png"
            alt={`${hero.name} — profile photo`}
            fill
            sizes="(max-width: 640px) 176px, 208px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </div>
  );
}

