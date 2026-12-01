import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/")({
  component: Page,
  head: () =>
    pageSeo(
      "Application hub — RWA Hub",
      "Demonstration consoles for RWA Hub. No production investor or issuer accounts are provisioned here.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Application hub" description="Entry point for demonstration consoles. No production investor or issuer accounts are provisioned from this interface.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
