import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { getApprovedJobs, getJobBySlug } from "@/data/approved-jobs";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/company/careers/$jobSlug")({
  component: JobDetailPage,
  head: ({ params }) => {
    const job = getJobBySlug(params.jobSlug);
    return pageSeo(
      job ? `${job.title} — Careers — RWA Hub` : "Role — RWA Hub",
      job?.description ?? "Open role at RWA Hub.",
    );
  },
});

function JobDetailPage() {
  const { jobSlug } = Route.useParams();
  const job = getJobBySlug(jobSlug);
  const related = getApprovedJobs()
    .filter((item) => item.slug !== jobSlug && item.department === job?.department)
    .slice(0, 3);

  if (!job || !job.approved) {
    return (
      <PageLayout>
        <section className="section-padding text-center px-4">
          <p className="text-muted-foreground">This role is not open.</p>
          <Link to="/company/careers" className="text-primary text-sm mt-4 inline-block">
            Back to careers
          </Link>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <article className="section-padding max-w-3xl mx-auto px-4">
        <Link
          to="/company/careers"
          activeOptions={{ exact: true }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft size={16} aria-hidden />
          All open roles
        </Link>

        <p className="text-xs uppercase tracking-wider text-primary">
          {job.department} · {job.team}
        </p>
        <h1 className="font-display text-3xl font-semibold text-foreground mt-2">{job.title}</h1>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed">{job.description}</p>
        <dl className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Location</dt>
            <dd className="font-medium">{job.location}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Employment type</dt>
            <dd className="font-medium">{job.employmentType}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Department</dt>
            <dd className="font-medium">{job.department}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Team</dt>
            <dd className="font-medium">{job.team}</dd>
          </div>
        </dl>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-foreground">The role</h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{job.about}</p>
        </section>

        <JobList title="What you'll do" items={job.responsibilities} />
        <JobList title="What we're looking for" items={job.requirements} />
        <JobList title="Nice to have" items={job.niceToHave} />

        {job.techStack.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-display text-lg font-semibold text-foreground">Tech stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {job.techStack.map((item) => (
                <li key={item} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <JobList title="Why join" items={job.whyThisRole} />
        <JobList title="What success looks like" items={job.successLooksLike} />
        <JobList title="Hiring process" items={job.hiringProcess} />

        <section className="mt-10 pt-8 border-t border-border" id="apply">
          <h2 className="font-display text-lg font-semibold">How to apply</h2>
          <ul className="mt-3 space-y-2">
            {job.howToApply.map((step) => (
              <li key={step} className="text-sm text-muted-foreground list-disc ml-5">
                {step}
              </li>
            ))}
          </ul>
          <Link
            to="/apply"
            search={{ position: job.title }}
            className="inline-flex mt-6 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold"
          >
            Apply for this role
          </Link>
        </section>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-lg font-semibold">Other {job.department.toLowerCase()} roles</h2>
            <ul className="mt-4 divide-y divide-border border border-border">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/company/careers/$jobSlug"
                    params={{ jobSlug: item.slug }}
                    className="block px-4 py-4 hover:bg-secondary/60"
                  >
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </PageLayout>
  );
}

function JobList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm text-muted-foreground list-disc ml-5 leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
