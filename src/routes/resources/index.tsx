import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import ResourcesHub from "@/components/resources/ResourcesHub";

export const Route = createFileRoute("/resources/")({
  component: ResourcesIndexPage,
  head: () => ({
    meta: [
      { title: "Resources — RWA Hub" },
      {
        name: "description",
        content: "Whitepaper, documentation, roadmap, API reference, and company resources with publication status.",
      },
    ],
  }),
});

function ResourcesIndexPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Resources"
            title="Documentation"
            highlight="& downloads"
            description="Published pages are the documents. The non-disclosure agreement, business plan, and full product requirements stay internal and are not listed for download."
          />
          <ResourcesHub />
        </div>
      </section>
    </PageLayout>
  );
}