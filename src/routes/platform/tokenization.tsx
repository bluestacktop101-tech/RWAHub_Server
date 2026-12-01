import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import AssetTokenizationLifecycle from "@/components/lifecycle/AssetTokenizationLifecycle";

export const Route = createFileRoute("/platform/tokenization")({
  component: TokenizationPage,
  head: () => ({
    meta: [
      { title: "Asset Tokenization — RWA Hub" },
      {
        name: "description",
        content: "Asset tokenization lifecycle stages, purposes, and delivery status on RWA Hub.",
      },
    ],
  }),
});

function TokenizationPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Platform"
            title="Asset tokenization"
            highlight="lifecycle"
            description="Structured stages from sponsor submission through redemption or settlement. Status badges reflect the current platform release."
          />
          <AssetTokenizationLifecycle />
        </div>
      </section>
    </PageLayout>
  );
}