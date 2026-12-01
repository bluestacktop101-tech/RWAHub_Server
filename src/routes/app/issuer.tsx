import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/issuer")({
  component: Page,
  head: () =>
    pageSeo("Asset issuer dashboard — RWA Hub", "Demonstration sponsor console. Issuance is not connected to production."),
});

function Page() {
  return (
    <AppPlatformShell title="Asset issuer dashboard" description="Demonstration sponsor console for issuance status and catalog drafts.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
