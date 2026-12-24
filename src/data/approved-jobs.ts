import { jobs } from "@/content/jobs";
import type { JobDepartment } from "@/content/jobs/types";
import type { ApprovedJob } from "@/types/careers";

const departmentOrder: JobDepartment[] = [
  "Business Development",
  "Marketing",
  "Research",
  "Product",
  "Design",
  "Data",
  "Operations",
  "Trust",
];

export function getApprovedJobs(): ApprovedJob[] {
  return jobs.map((job) => ({
    approved: true,
    slug: job.slug,
    title: job.title,
    category: job.department,
    department: job.department,
    team: job.team,
    location: job.location,
    type: job.type,
    employmentType: job.type,
    stage: job.stage,
    description: job.summary,
    about: job.about,
    responsibilities: job.responsibilities,
    requirements: job.requirements,
    niceToHave: job.niceToHave,
    techStack: job.techStack ?? [],
    whyThisRole: job.benefits,
    successLooksLike: job.successLooksLike ?? [],
    hiringProcess: job.hiringProcess ?? [],
    howToApply: job.howToApply ?? [],
    }));
}

export function getJobBySlug(slug: string): ApprovedJob | undefined {
  return getApprovedJobs().find((job) => job.slug === slug);
}

export const jobCategories = [
  "All",
  ...departmentOrder.filter((department) => jobs.some((job) => job.department === department)),
] as const;
