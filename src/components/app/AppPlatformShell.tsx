import { Link, useLocation } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import DemoEnvironmentBanner from "@/components/app/DemoEnvironmentBanner";

const appLinks = [
  { to: "/app/", label: "Hub" },
  { to: "/app/investor", label: "Investor" },
  { to: "/app/issuer", label: "Issuer" },
  { to: "/app/portfolio", label: "Portfolio" },
  { to: "/app/wallet", label: "Wallet" },
  { to: "/app/browse", label: "Browse assets" },
  { to: "/app/transactions", label: "Transactions" },
  { to: "/app/issuance", label: "Issuance" },
  { to: "/app/identity", label: "Identity" },
  { to: "/app/notifications", label: "Notifications" },
  { to: "/app/settings", label: "Settings" },
  { to: "/app/admin", label: "Admin" },
] as const;

export default function AppPlatformShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  const location = useLocation();

  return (
    <PageLayout>
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4">
          <DemoEnvironmentBanner />

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-56 shrink-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Application</p>
              <nav aria-label="Demonstration application" className="flex lg:flex-col flex-wrap gap-1">
                {appLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`rounded-md px-3 py-2 text-sm ${
                      location.pathname === link.to
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </aside>

            <div className="flex-1 min-w-0">
              <h1 className="font-display text-2xl font-semibold text-foreground">{title}</h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">{description}</p>
              {children ? <div className="mt-8">{children}</div> : null}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export function DemoPanel({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-sm text-foreground">{value}</p>
    </div>
  );
}