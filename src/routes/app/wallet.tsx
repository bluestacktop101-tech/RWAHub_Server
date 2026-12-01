import { createFileRoute, Link } from "@tanstack/react-router";
import AppPlatformShell, { DemoPanel } from "@/components/app/AppPlatformShell";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/app/wallet")({
  component: Page,
  head: () =>
    pageSeo("Wallet connection — RWA Hub", "Demonstration wallet screen. Wallet connection is disabled."),
});

function Page() {
  return (
    <AppPlatformShell title="Wallet connection" description="Testnet-style connect button with no chain ID enforced in production.">
      <div className="grid sm:grid-cols-2 gap-4">
        <DemoPanel label="Environment" value="demonstration" />
        <DemoPanel label="Production data" value="isolated — not shown" />
      </div>
          <button type="button" disabled className="mt-4 rounded-lg border border-border px-4 py-2 text-sm opacity-60 cursor-not-allowed">
            Connect wallet (demo disabled)
          </button>
    </AppPlatformShell>
  );
}
