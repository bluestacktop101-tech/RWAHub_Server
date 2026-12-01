import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import PlatformTechnicalOverview from "@/components/technology/PlatformTechnicalOverview";

export const Route = createFileRoute("/technology/technical-architecture")({
  component: TechnicalArchitecturePage,
  head: () => ({
    meta: [
      { title: "Technical Architecture — RWA Hub" },
      {
        name: "description",
        content:
          "Deployed and proposed platform architecture, components, API infrastructure, and token standards status.",
      },
    ],
  }),
});

function TechnicalArchitecturePage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Technology"
            title="Technical"
            highlight="architecture"
            description="System overview with SVG diagrams. Proposed components are dashed and labeled separately from deployed infrastructure."
          />
          <PlatformTechnicalOverview />
        </div>
      </section>
    </PageLayout>
  );
}