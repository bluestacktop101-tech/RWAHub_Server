import { createFileRoute, Link } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import ProductStatusBadge from "@/components/ProductStatusBadge";

export const Route = createFileRoute("/platform/investor-dashboard")({
  component: InvestorDashboardInfoPage,
  head: () => ({
    meta: [
      { title: "Investor Dashboard — RWA Hub" },
      { name: "description", content: "Investor dashboard product status and demonstration application entry." },
    ],
  }),
});

function InvestorDashboardInfoPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Platform"
            title="Investor"
            highlight="dashboard"
            description="Consolidated portfolio and activity views are on the product roadmap. A labelled demonstration interface is available for UX review."
          />
          <div className="-mt-4 mb-6">
            <ProductStatusBadge status="planned" />
          </div>
          <Link
            to="/app/investor"
            className="inline-flex rounded-lg bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Open demonstration investor console
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}