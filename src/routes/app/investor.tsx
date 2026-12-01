import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/investor")({
  component: Page,
  head: () =>
    pageSeo("Investor dashboard — RWA Hub", "Demonstration investor overview. Metrics are not live holdings."),
});

function Page() {
  return (
    <AppPlatformShell title="Investor dashboard" description="Demonstration investor overview. Portfolio metrics are not connected to live holdings.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
