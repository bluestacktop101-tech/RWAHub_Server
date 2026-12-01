import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import CapabilityGrid from "@/components/CapabilityGrid";
import { companyPositioning, productStatusDisclaimer } from "@/content/company-positioning";
import { verifiedCorporate } from "@/config/verified-corporate";

export function aboutHead() {
  return {
    meta: [
      { title: "About Us — RWA Hub" },
      { name: "description", content: companyPositioning },
      { property: "og:title", content: "About Us — RWA Hub" },
      {
        property: "og:description",
        content: "Corporate profile, mission, technology scope, and leadership for RWA Hub.",
      },
    ],
  };
}

export function AboutPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader tag="Company" title="About" highlight="RWA Hub" description={companyPositioning} />

          <div className="grid gap-5 lg:grid-cols-2">
          <CorporateSection title="Company overview">
            <p>
              {verifiedCorporate.brandName} builds software infrastructure for real-world asset tokenization,
              marketplace catalogues, and administrative APIs. Public materials distinguish operational capabilities from
              work in development and planned roadmap items.
            </p>
            <p className="mt-3">
              We do not publish incorporation numbers, licenses, or partnership claims on this site until they are
              verified and added through internal corporate configuration.
            </p>
          </CorporateSection>

          <CorporateSection title="Mission">
            <p>
              Deliver reliable financial-technology infrastructure so sponsors, distributors, and investors can work
              with tokenized real-world assets under appropriate legal and compliance frameworks.
            </p>
          </CorporateSection>

          <CorporateSection title="Vision">
            <p>
              Transparent, standards-aware infrastructure where digital instruments reflect defined rights in
              underlying assets, supported by auditable operations and clear product status communication.
            </p>
          </CorporateSection>

          <CorporateSection title="Business model">
            <p>
              RWA Hub develops and operates platform software: marketplace and catalog services, records APIs for asset
              and user administration, and client sync for distributed deployments. Commercial terms for issuers and
              institutions are agreed separately; they are not published as generic marketing claims on this site.
            </p>
          </CorporateSection>

          <CorporateSection title="Core technology">
            <ul className="list-disc ml-5 space-y-2">
              {verifiedCorporate.operationalCapabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-3">
              See{" "}
              <Link to="/technology/technical-architecture" className="text-primary hover:underline">
                Technical Architecture
              </Link>{" "}
              for deployed vs proposed components and token standards.
            </p>
          </CorporateSection>

          <CorporateSection title="Company principles">
            <ul className="list-disc ml-5 space-y-2">
              <li>Accurate product status labels (Operational, In development, Planned)</li>
              <li>No marketing of unverified AUM, investor counts, or performance figures</li>
              <li>Demonstration marketplace data clearly separated from production offerings</li>
              <li>Compliance-aware design without substituting for legal or regulatory advice</li>
            </ul>
          </CorporateSection>

          <CorporateSection title="Development history">
            <p>
              RWA Hub&apos;s public site and API tier have been iterated as an integrated TanStack Start client with Nitro
              catalog routes and optional Supabase-backed hiring and administration features. A dated corporate timeline
              is not published until verified historical records are on file.
            </p>
          </CorporateSection>

          <CorporateSection title="Long-term strategy">
            <p>
              Expand tokenization workflows, compliance modules, investor and issuer consoles, and blockchain settlement
              where supported by deployed contracts and legal structures. Priority remains truthful disclosure of what is
              live today versus roadmap.
            </p>
            <p className="mt-3">
              <Link to="/resources/roadmap" className="text-primary hover:underline">
                Product roadmap
              </Link>
            </p>
          </CorporateSection>

          <CorporateSection title="Leadership">
            <div className="grid sm:grid-cols-3 gap-4 mt-4">
              {verifiedCorporate.leadership.map((member) => (
                <div key={member.name} className="text-center p-4 rounded-xl border border-border bg-card">
                  <img
                    src={member.photo}
                    alt=""
                    className="w-16 h-16 rounded-full object-cover mx-auto border border-border"
                  />
                  <p className="font-display font-semibold text-foreground mt-3">{member.name}</p>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>
              ))}
            </div>
            <Link to="/company/leadership" className="text-sm text-primary hover:underline inline-block mt-4">
              Leadership page
            </Link>
          </CorporateSection>

          <CorporateSection title="Corporate information">
            <dl className="text-sm space-y-3">
              <div>
                <dt className="text-muted-foreground">Brand</dt>
                <dd className="text-foreground">{verifiedCorporate.legalName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Headquarters</dt>
                <dd className="text-foreground">
                  {verifiedCorporate.headquartersCity}, {verifiedCorporate.headquartersRegion},{" "}
                  {verifiedCorporate.headquartersCountry}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd>
                  <a href={`mailto:${verifiedCorporate.contactEmail}`} className="text-primary hover:underline">
                    {verifiedCorporate.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="text-foreground">{verifiedCorporate.contactPhone}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Website</dt>
                <dd className="text-foreground">{verifiedCorporate.publicWebsite}</dd>
              </div>
            </dl>
          </CorporateSection>

          </div>
          <div className="mt-16 pt-10 border-t border-border">
            <h2 className="font-display text-2xl font-semibold text-foreground">Platform capabilities</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{productStatusDisclaimer}</p>
            <div className="mt-8">
              <CapabilityGrid showDisclaimer={false} />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function CorporateSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-6 md:p-8">
      <h2 className="font-display text-xl font-semibold text-foreground">{title}</h2>
      <div className="mt-4 text-sm text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ to: "/company/about" });
  },
});