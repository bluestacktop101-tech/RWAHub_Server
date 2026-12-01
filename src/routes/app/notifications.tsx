import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/notifications")({
  component: Page,
  head: () =>
    pageSeo("Notifications — RWA Hub", "Demonstration notification list. No delivery service is connected."),
});

function Page() {
  return (
    <AppPlatformShell title="Notification management" description="In-app notifications list (demonstration, no delivery backend).">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
