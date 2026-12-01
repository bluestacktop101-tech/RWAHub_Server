import { createFileRoute, Link } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";

const links = [
  { to: "/legal/terms", label: "Terms of Service" },
  { to: "/legal/privacy", label: "Privacy Policy" },
  { to: "/legal/risk-disclosure", label: "Risk Disclosure" },
  { to: "/legal/cookie-policy", label: "Cookie Policy" },
  { to: "/legal/regulatory", label: "Regulatory Information" },
  { to: "/legal/investor-eligibility", label: "Investor Eligibility" },
] as const;

export const Route = createFileRoute("/legal/")({
  component: LegalIndexPage,
  head: () => ({
    meta: [
      { title: "Legal — RWA Hub" },
      { name: "description", content: "Terms, privacy, risk, cookies, regulatory information, and investor eligibility." },
    ],
  }),
});

function LegalIndexPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display text-3xl font-semibold text-foreground">Legal</h1>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {links.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="block py-4 text-sm font-medium text-foreground hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}