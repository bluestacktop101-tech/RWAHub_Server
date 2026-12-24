import type { JobPosting } from "./types";

/** Default reasons to apply. Compensation is discussed in the process and is not listed here. */
export const sharedBenefits = [
  "Work on RWAHub’s real-world asset platform",
  "High ownership and visible product impact",
  "Close collaboration across engineering, product, and design",
  "Remote-friendly, with headquarters in Miami, Florida",
];

export const defaultHowToApply = [
  "Resume or LinkedIn",
  "Portfolio or relevant work samples (if applicable)",
  "Examples of relevant work you're proud of",
];

export const defaultHiringProcess = [
  "Application review",
  "Role-specific interview",
  "Final discussion",
];

export type JobDraft = Omit<
  JobPosting,
  "benefits" | "open" | "order" | "stage" | "techStack" | "howToApply" | "successLooksLike" | "hiringProcess"
> & {
  open?: boolean;
  order?: number;
  stage?: string;
  techStack?: string[];
  howToApply?: string[];
  successLooksLike?: string[];
  hiringProcess?: string[];
  sourceUrl?: string;
  benefits?: string[];
};

export function defineJob(draft: JobDraft): JobPosting {
  return {
    open: draft.open ?? true,
    order: draft.order ?? 100,
    benefits: draft.benefits ?? sharedBenefits,
    howToApply: draft.howToApply ?? defaultHowToApply,
    hiringProcess: draft.hiringProcess ?? defaultHiringProcess,
    slug: draft.slug,
    title: draft.title,
    department: draft.department,
    team: draft.team,
    location: draft.location,
    type: draft.type,
    ...(draft.stage ? { stage: draft.stage } : {}),
    ...(draft.techStack?.length ? { techStack: draft.techStack } : {}),
    ...(draft.successLooksLike?.length ? { successLooksLike: draft.successLooksLike } : {}),
    summary: draft.summary,
    about: draft.about,
    responsibilities: draft.responsibilities,
    requirements: draft.requirements,
    niceToHave: draft.niceToHave,
  };
}
