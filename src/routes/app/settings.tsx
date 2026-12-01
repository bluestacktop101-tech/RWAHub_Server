import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/settings")({
  component: Page,
  head: () => pageSeo("Account settings — RWA Hub", "Demonstration account settings. Fields are not saved to production."),
});

function Page() {
  return (
    <AppPlatformShell title="Account settings" description="Profile fields are local UI state only in demonstration mode.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
