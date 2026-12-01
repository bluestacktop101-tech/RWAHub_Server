import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/admin")({
  component: Page,
  head: () =>
    pageSeo(
      "Administrative dashboard — RWA Hub",
      "Demonstration link to company administration. Not an issuer operations console.",
    ),
});

function Page() {
  return (
    <AppPlatformShell title="Administrative dashboard" description="Link to protected company admin for hiring data — not a substitute for issuer operations.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>
          <Link to="/admin" className="inline-flex mt-4 text-sm font-semibold text-primary hover:underline">
            Company admin (hiring)
          </Link>
    </AppPlatformShell>
  );
}
