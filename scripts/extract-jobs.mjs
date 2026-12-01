import fs from "node:fs";

const hiringPath = new URL("../src/routes/hiring.tsx", import.meta.url);
const lines = fs.readFileSync(hiringPath, "utf8").split(/\r?\n/);
let body = lines.slice(40, 618).join("\n").replace(/^const jobs: JobPosition\[\] = /, "[").replace(/^\[/, "[");
if (!body.trimEnd().endsWith("];")) body = body.trimEnd();
const withApproved = body.replace(/^\s*\{\s*$/gm, "  { approved: true,");

const out = `import type { ApprovedJob } from "@/types/careers";

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const rawJobs: ApprovedJob[] = ${withApproved}

export function getApprovedJobs(): ApprovedJob[] {
  return rawJobs
    .filter((j) => j.approved)
    .map((j) => ({
      ...j,
      slug: slugify(j.title),
      department: j.category,
      employmentType: j.type,
    }));
}

export function getJobBySlug(slug: string): ApprovedJob | undefined {
  return getApprovedJobs().find((j) => j.slug === slug);
}

export const jobCategories = ["All", "Engineering", "Product", "Design", "Operations"] as const;
`;

fs.writeFileSync(new URL("../src/data/approved-jobs.ts", import.meta.url), out);
console.log("wrote approved-jobs.ts");