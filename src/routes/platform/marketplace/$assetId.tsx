import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { getMarketplaceAsset } from "@/data/marketplace-assets";
import { pageSeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/platform/marketplace/$assetId")({
  component: AssetDetailPage,
  head: ({ params }) => {
    const asset = getMarketplaceAsset(params.assetId);
    return pageSeo(
      asset ? `${asset.name} — RWA Hub` : "Asset — RWA Hub",
      asset?.shortDescription ?? "Demonstration marketplace listing. Not available for investment.",
    );
  },
});

function AssetDetailPage() {
  const { assetId } = Route.useParams();
  const asset = getMarketplaceAsset(assetId);

  if (!asset) {
    return (
      <PageLayout>
        <section className="section-padding text-center">
          <p className="text-muted-foreground">Asset not found.</p>
          <Link to="/platform/marketplace" className="text-primary text-sm mt-4 inline-block">
            Back to marketplace
          </Link>
        </section>
      </PageLayout>
    );
  }

  const sections: { title: string; body: string | string[] }[] = [
    { title: "Asset overview", body: asset.overview },
    { title: "Asset valuation", body: asset.valuationLabel },
    { title: "Legal ownership structure", body: asset.legalOwnership },
    { title: "Tokenization structure", body: asset.tokenizationStructure },
    { title: "Asset documentation", body: asset.documentation },
    { title: "Issuer information", body: asset.issuerInformation },
    { title: "Custody information", body: asset.custodyInformation },
    { title: "Investment risks", body: asset.investmentRisks },
    { title: "Fees", body: asset.fees },
    { title: "Transfer restrictions", body: asset.transferRestrictions },
    { title: "Redemption conditions", body: asset.redemptionConditions },
  ];

  return (
    <PageLayout>
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-4">
          <Link
            to="/platform/marketplace"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Marketplace
          </Link>

          <div className="flex items-start gap-3 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 mb-8">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden />
            <p>
              <strong className="font-semibold text-amber-950">Demonstration asset. Not available for investment.</strong>{" "}
              No payment, subscription, or transfer functionality is enabled.
            </p>
          </div>

          <p className="text-xs uppercase tracking-wider text-muted-foreground">{asset.category}</p>
          <h1 className="font-display text-3xl font-semibold text-foreground mt-2">{asset.name}</h1>
          <p className="text-muted-foreground mt-2">{asset.location}</p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{asset.shortDescription}</p>

          <dl className="mt-8 grid sm:grid-cols-2 gap-4 text-sm">
            <Meta label="Tokenization status" value={asset.tokenizationStatus} />
            <Meta label="Blockchain network" value={asset.blockchainNetwork} />
            <Meta label="Risk classification" value={asset.riskClassification} />
            <Meta label="Investor eligibility" value={asset.investorEligibility} />
          </dl>

          <div className="mt-8 flex gap-3">
            <Button disabled className="opacity-50 cursor-not-allowed">
              Invest (disabled)
            </Button>
            <Button disabled variant="outline" className="opacity-50 cursor-not-allowed">
              Pay / subscribe (disabled)
            </Button>
          </div>

          <div className="mt-12 space-y-8">
            {sections.map((section) => (
              <article key={section.title} className="border-t border-border pt-8">
                <h2 className="font-display text-lg font-semibold text-foreground">{section.title}</h2>
                {Array.isArray(section.body) ? (
                  <ul className="mt-3 space-y-2">
                    {section.body.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground leading-relaxed list-disc ml-5">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{section.body}</p>
                )}
              </article>
            ))}
          </div>

          <p className="mt-12 text-xs text-muted-foreground border-t border-border pt-6 leading-relaxed">
            Token ownership, when implemented, represents rights defined by applicable legal agreements. It does not
            automatically constitute direct ownership of the underlying physical asset unless expressly stated in
            verified offering documents.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card/50 p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium text-foreground text-sm">{value}</dd>
    </div>
  );
}