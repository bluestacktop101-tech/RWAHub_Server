import type { JobPosting } from "./types";

const modules = import.meta.glob("./roles/*.ts", { eager: true }) as Record<
  string,
  { default: JobPosting }
>;

function isTemplate(path: string) {
  return path.includes("/_template") || path.includes("\\_template");
}

function collectJobs(includeClosed: boolean): JobPosting[] {
  return Object.entries(modules)
    .filter(([path]) => !isTemplate(path))
    .map(([, mod]) => mod.default)
    .filter((job): job is JobPosting => Boolean(job?.slug))
    .filter((job) => includeClosed || job.open !== false)
    .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.title.localeCompare(b.title));
}

export const jobs: JobPosting[] = collectJobs(false);

export function getJob(slug: string) {
  return jobs.find((item) => item.slug === slug);
}
