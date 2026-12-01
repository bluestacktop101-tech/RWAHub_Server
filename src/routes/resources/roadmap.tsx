import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import ProductRoadmap from "@/components/roadmap/ProductRoadmap";
import { planningPhases } from "@/content/rwahub-documents";

export const Route = createFileRoute("/resources/roadmap")({
  component: RoadmapPage,
  head: () => ({
    meta: [
      { title: "Product Roadmap — RWAHub" },
      {
        name: "description",
        content:
          "Product roadmap for Assetora. Status labels show what is available, in development, and planned.",
      },
    ],
  }),
});

function RoadmapPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Resources</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">Product roadmap</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground leading-relaxed">
          Four phases from platform foundation through production expansion. Each line states the current status.
          </p>
          <div className="mt-12">
            <ProductRoadmap />
          </div>

          <section className="mt-16 border-t border-border pt-10">
            <h2 className="font-display text-xl font-semibold text-foreground">Planning horizon</h2>
            <p className="mt-3 max-w-3xl text-sm text-muted-foreground leading-relaxed">
              The schedule below starts after funding, staffing, and scope are approved. Every phase is planned.
            </p>
            <ol className="mt-6 divide-y divide-border border border-border bg-card">
              {planningPhases.map((phase) => (
                <li key={phase.period} className="grid gap-2 px-5 py-5 md:grid-cols-[10rem_1fr]">
                  <p className="text-sm font-semibold text-foreground">{phase.period}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{phase.objective}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>
    </PageLayout>
  );
}