import { Link } from "@tanstack/react-router";
import { Briefcase, MapPin } from "lucide-react";
import type { ApprovedJob } from "@/types/careers";

export default function JobListingCard({ job }: { job: ApprovedJob & { slug: string } }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 hover:border-primary/35 transition-colors">
      <div className="flex flex-wrap gap-2 mb-2">
        <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full bg-primary/10 text-primary">
          {job.department ?? job.category}
        </span>
        <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-secondary text-muted-foreground">
          {job.team}
        </span>
        <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-secondary text-muted-foreground">
          {job.employmentType ?? job.type}
        </span>
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground">{job.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{job.description}</p>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin size={14} className="shrink-0" aria-hidden />
        {job.location}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          to="/company/careers/$jobSlug"
          params={{ jobSlug: job.slug }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <Briefcase size={14} aria-hidden />
          View role
        </Link>
        <Link
          to="/apply"
          search={{ position: job.title }}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Apply
        </Link>
      </div>
    </article>
  );
}