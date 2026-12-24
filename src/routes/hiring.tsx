import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import JobListingCard from "@/components/careers/JobListingCard";
import { getApprovedJobs, jobCategories } from "@/data/approved-jobs";
import { verifiedCorporate } from "@/config/verified-corporate";

export function careersHead() {
  return {
    meta: [
      { title: "Careers — RWAHub" },
      {
        name: "description",
        content: "Careers at RWAHub: culture, working principles, hiring process, and approved opportunities.",
      },
      { property: "og:title", content: "Careers — RWAHub" },
      { property: "og:description", content: "Open roles supporting RWAHub platform development and operations." },
    ],
  };
}

const cultureSections = [
  {
    title: "Company culture",
    body: "Accurate communication about product status, respect for compliance boundaries, and engineering ownership without inflated marketing claims.",
  },
  {
    title: "Engineering principles",
    body: "Ship verifiable capabilities first, label demonstration vs production clearly, prefer simple correct diffs, and document API behavior before promising on-chain features.",
  },
  {
    title: "Working environment",
    body: "Remote-first collaboration with headquarters in Miami, Florida. Tools and schedules vary by role; specific benefits are discussed during recruitment.",
  },
  {
    title: "Hiring process",
    body: "Review of application materials, structured interviews where applicable, role-specific evaluation, and reference checks before offer. Timelines vary by role.",
  },
];

export function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const jobs = getApprovedJobs();
  const filtered =
    selectedCategory === "All" ? jobs : jobs.filter((job) => job.category === selectedCategory);

  return (
    <PageLayout>
      <section className="py-16 md:py-20">
        <div className="page-frame">
          <SectionHeader
            tag="Careers"
            title="Build"
            highlight="RWAHub"
            description={`${jobs.length} open roles across product, design, research, data, marketing, business development, compliance, and operations. Remote, with headquarters in ${verifiedCorporate.headquartersCity}, ${verifiedCorporate.headquartersRegion}.`}
          />

          <div className="grid sm:grid-cols-2 gap-4 mb-14">
            {cultureSections.map((block) => (
              <div key={block.title} className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-display text-base font-semibold text-foreground">{block.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{block.body}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display text-xl font-semibold text-foreground mb-4" id="open-roles">
            Open roles
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {jobCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
                {cat !== "All" ? (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({jobs.filter((j) => j.category === cat).length})
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">No approved openings in this category.</p>
            ) : (
              filtered.map((job) => <JobListingCard key={job.slug} job={job} />)
            )}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-card p-8" id="apply">
            <h2 className="font-display text-xl font-semibold text-foreground">Application form</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Submit materials through the secure application page. Resume upload is required; files are validated and
              stored server-side when Supabase is configured.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold"
              >
                Open application form
              </Link>
              <a
                href={verifiedCorporate.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium"
              >
                LinkedIn <ExternalLink size={14} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export const Route = createFileRoute("/hiring")({
  beforeLoad: () => {
    throw redirect({ to: "/company/careers" });
  },
});