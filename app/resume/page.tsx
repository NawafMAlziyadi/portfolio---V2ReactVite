import type { Metadata } from "next";
import { RESUME_PATH } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/button-link";
import { MotionSection } from "@/components/ui/motion-section";
import { ResumePreview } from "@/components/sections/resume-preview";

export const metadata: Metadata = {
  title: "Resume",
  description: "Preview and download Nawaf Alotaibi's resume.",
};

export default function ResumePage() {
  return (
    <div className="bg-background pb-24">
      <MotionSection className="mx-auto max-w-5xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent-strong">Resume</p>
        <h1 className="heading-font mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          CV / Resume
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          A concise overview of my experience, skills, and projects — available to download or view
          directly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={RESUME_PATH}>Download resume</ButtonLink>
        </div>
      </MotionSection>

      <div className="mx-auto max-w-5xl px-4 pb-4 sm:px-6 lg:px-8">
        <ResumePreview />
      </div>
    </div>
  );
}
