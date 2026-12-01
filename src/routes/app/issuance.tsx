import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/issuance")({
  component: Page,
  head: () =>
    pageSeo("Asset issuance — RWA Hub", "Demonstration issuance screens. Nothing is written to a production registry."),
});

function Page() {
  return (
    <AppPlatformShell title="Asset issuance workflow" description="Wizard UI sample without persisting to production registry.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
