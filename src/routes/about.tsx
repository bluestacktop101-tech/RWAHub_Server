import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import CapabilityGrid from "@/components/CapabilityGrid";
import { companyPositioning, productStatusDisclaimer } from "@/content/company-positioning";
import { verifiedCorporate } from "@/config/verified-corporate";

export function aboutHead() {
  return {
    meta: [
      { title: "About Us — RWAHub" },
      { name: "description", content: companyPositioning },
      { property: "og:title", content: "About Us — RWAHub" },
      {
        property: "og:description",
        content: "Corporate profile, mission, technology scope, and leadership for RWAHub.",
      },
    ],
  };
}

export function AboutPage() {
  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader tag="Company" title="About" highlight="RWAHub" description={companyPositioning} />

          <div className="grid gap-5 lg:grid-cols-2">
          <CorporateSection title="Company overview">
            <p>
              {verifiedCorporate.brandName} builds Assetora, software for real-world asset tokenization, marketplace
              access, and asset administration. Public materials label each capability as operational, in development,
              or planned.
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
              {verifiedCorporate.brandName} develops and operates Assetora: the marketplace preview, catalog services,
              and administration for asset and user records. Commercial terms for issuers and institutions are agreed
              separately.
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
            for the current architecture and planned components.
            </p>
          </CorporateSection>

          <CorporateSection title="Company principles">
            <ul className="list-disc ml-5 space-y-2">
              <li>Accurate product status labels: Operational, In development, and Planned</li>
              <li>Demonstration marketplace listings kept separate from investment and trading</li>
              <li>Compliance-aware design that does not replace legal or regulatory advice</li>
            </ul>
          </CorporateSection>

          <CorporateSection title="Product direction">
            <p>
              Assetora will expand tokenization, verification, custody records, and settlement as each capability is
              ready. The public roadmap shows what is available now and what remains planned.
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