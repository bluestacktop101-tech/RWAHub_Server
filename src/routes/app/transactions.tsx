import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import EmptyState from "@/components/EmptyState";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/transactions")({
  component: Page,
  head: () =>
    pageSeo(
      "Transaction history — RWA Hub",
      "Demonstration transaction history. No ledger is connected.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Transaction history" description="No ledger connected; history list is empty in demonstration.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>
      <EmptyState title="No transactions" body="This demonstration view has no ledger entries." />

    </AppPlatformShell>
  );
}
