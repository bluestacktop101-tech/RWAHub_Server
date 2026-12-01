import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import LeadershipProfileCard from "@/components/leadership/LeadershipProfileCard";
import { leadershipProfiles } from "@/data/verified-leadership";
import { verifiedCorporate } from "@/config/verified-corporate";

export function leadershipHead() {
  return {
    meta: [
      { title: "Leadership — RWA Hub" },
      {
        name: "description",
        content: "RWA Hub leadership team. Verified names, roles, and photographs only.",
      },
      { property: "og:title", content: "Leadership — RWA Hub" },
      {
        property: "og:description",
        content: "Leadership profiles for RWA Hub platform governance and technology.",
      },
    ],
  };
}

export function LeadershipPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Company"
            title="Leadership"
            highlight="& team"
            description="Verified leadership information: name, position, and professional photograph. Biographies, experience, and individual social profiles are published only when confirmed — not fabricated."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {leadershipProfiles.map((profile) => (
              <LeadershipProfileCard key={profile.id} profile={profile} />
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground">
            Company LinkedIn:{" "}
            <a
              href={verifiedCorporate.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              rwahubassets-io
            </a>
          </p>
          <p className="mt-4">
            <Link to="/company/careers" className="text-sm font-semibold text-primary hover:underline">
              Careers →
            </Link>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}

export const Route = createFileRoute("/team")({
  beforeLoad: () => {
    throw redirect({ to: "/company/leadership" });
  },
});