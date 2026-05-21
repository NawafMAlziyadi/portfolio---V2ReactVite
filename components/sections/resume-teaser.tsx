import { MotionSection } from "@/components/ui/motion-section";
import { Section } from "@/components/ui/section";
import { RESUME_PATH } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/button-link";
import { ResumePreview } from "@/components/sections/resume-preview";

export function ResumeTeaserSection() {
  return (
    <MotionSection>
      <Section
        id="resume"
        eyebrow="Resume"
        title="Download or preview"
        subtitle="A concise overview of my experience, skills, and projects — available to view or download."
      >
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card/80 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="heading-font text-xl font-semibold">Curriculum vitae</p>
            <p className="mt-2 max-w-xl text-muted">
              Experience, education, certifications, and skills — ready for recruiters and hiring
              managers.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={RESUME_PATH}>Download resume</ButtonLink>
          </div>
        </div>
        <ResumePreview />
      </Section>
    </MotionSection>
  );
}
