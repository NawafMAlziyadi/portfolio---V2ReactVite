import { RESUME_PATH } from "@/lib/constants";

export function ResumePreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <iframe
        title="Resume preview"
        src={`${RESUME_PATH}#toolbar=0`}
        className="aspect-[8.5/11] w-full min-h-[70vh] bg-background"
      />
    </div>
  );
}
