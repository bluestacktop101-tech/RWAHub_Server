import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import EmptyState from "@/components/EmptyState";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/portfolio")({
  component: Page,
  head: () =>
    pageSeo(
      "Portfolio management — RWA Hub",
      "Demonstration portfolio view. No live holdings are shown.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Portfolio management" description="Simulated positions table — always empty in demo mode.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>
      <EmptyState title="No positions" body="This demonstration view does not load production holdings." />

    </AppPlatformShell>
  );
}
