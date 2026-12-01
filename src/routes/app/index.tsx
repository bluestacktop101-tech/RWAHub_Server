import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/")({
  component: Page,
  head: () =>
    pageSeo(
      "Assetora platform preview",
      "Preview screens for Assetora. These screens do not open investment, trading, or production accounts.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Assetora preview" description="Preview screens for wallets, identity, issuance, and portfolios. Investment and trading are not available here.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production accounts" value="not connected" />
      </div>

    </AppPlatformShell>
  );
}
