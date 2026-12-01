import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight } from "lucide-react";
import type { MarketplaceAsset } from "@/data/marketplace-assets";
import { Button } from "@/components/ui/button";

export default function AssetCard({ asset }: { asset: MarketplaceAsset }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card overflow-hidden">
      {asset.imageUrl ? (
        <div className="h-36 bg-secondary/50 border-b border-border">
          <img src={asset.imageUrl} alt="" className="w-full h-full object-cover opacity-80" />
        </div>
      ) : (
        <div className="h-24 bg-secondary/40 border-b border-border" />
      )}

      {asset.isDemonstration ? (
        <div className="flex items-start gap-2 px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-900">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden />
          <span>Demonstration asset. Not available for investment.</span>
        </div>
      ) : null}

      <div className="p-5 flex flex-col flex-1 gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{asset.category}</p>
          <h3 className="font-display text-base font-semibold text-foreground mt-1 leading-snug">{asset.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{asset.location}</p>
        </div>

        <dl className="grid grid-cols-1 gap-2 text-xs">
          <Row label="Valuation" value={asset.valuationLabel} />
          <Row label="Tokenization" value={asset.tokenizationStatus} />
          <Row label="Ownership" value={asset.ownershipStructure} />
          <Row label="Network" value={asset.blockchainNetwork} />
          <Row label="Eligibility" value={asset.investorEligibility} />
          <Row label="Risk" value={asset.riskClassification} />
        </dl>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full pointer-events-none opacity-60"
            disabled
            title="Investment disabled for demonstration assets"
          >
            Invest (disabled)
          </Button>
          <Link
            to="/platform/marketplace/$assetId"
            params={{ assetId: asset.slug }}
            className="inline-flex"
          >
            <Button variant="secondary" size="sm" className="w-full group">
              Asset details
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 justify-between border-b border-border/60 pb-1.5 last:border-0">
      <dt className="text-muted-foreground shrink-0">{label}</dt>
      <dd className="text-foreground text-right leading-snug max-w-[62%]">{value}</dd>
    </div>
  );
}