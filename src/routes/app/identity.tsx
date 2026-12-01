import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/identity")({
  component: Page,
  head: () =>
    pageSeo(
      "Identity verification — RWA Hub",
      "Demonstration identity form. Submissions are not stored as production records.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Identity verification" description="Submissions are not stored as production KYC records.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>

    </AppPlatformShell>
  );
}
