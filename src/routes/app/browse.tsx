import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/browse")({
  component: Page,
  head: () => pageSeo("Asset browsing — RWA Hub", "Demonstration entry to marketplace listings."),
});

function Page() {
  return (
    <AppPlatformShell title="Asset browsing" description="Routes to marketplace demonstration listings.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>
          <Link to="/platform/marketplace" className="inline-flex mt-4 text-sm font-semibold text-primary hover:underline">
            Open marketplace catalog
          </Link>
    </AppPlatformShell>
  );
}
