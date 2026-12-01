import ProductStatusBadge from "@/components/ProductStatusBadge";
import type { ProductStatus } from "@/content/company-positioning";

const stages: {
  title: string;
  purpose: string;
  status: ProductStatus;
}[] = [
  {
    title: "Asset submission",
    purpose: "Sponsors provide asset class, location, and initial disclosure package for intake review.",
    status: "in_development",
  },
  {
    title: "Due diligence",
    purpose: "Legal, operational, and data validation before structuring or valuation is accepted.",
    status: "in_development",
  },
  {
    title: "Legal structuring",
    purpose: "Define entities, economic rights, and investor agreements that govern the instrument.",
    status: "in_development",
  },
  {
    title: "Asset valuation",
    purpose: "Independent or sponsor-provided valuation references attached to the asset record.",
    status: "in_development",
  },
  {
    title: "Compliance verification",
    purpose: "Eligibility, jurisdictional rules, and policy checks before publication or distribution.",
    status: "in_development",
  },
  {
    title: "Token issuance",
    purpose: "Configure supply and digital representation; deploy or register tokens when contracts exist.",
    status: "planned",
  },
  {
    title: "Distribution",
    purpose: "Make the instrument available to eligible investors per offering terms.",
    status: "planned",
  },
  {
    title: "Asset administration",
    purpose: "Ongoing record updates, corporate actions, and disclosures via platform APIs.",
    status: "in_development",
  },
  {
    title: "Redemption or settlement",
    purpose: "Process exits, physical delivery, or cash settlement per legal documentation.",
    status: "planned",
  },
];

export default function AssetTokenizationLifecycle() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
        Token ownership represents rights defined by applicable legal agreements. It does not automatically constitute
        direct ownership of the underlying physical asset unless expressly stated in verified offering documents.
      </p>

      <ol className="relative space-y-0">
        {stages.map((stage, index) => (
          <li key={stage.title} className="relative pl-8 pb-10 last:pb-0">
            {index < stages.length - 1 ? (
              <span
                className="absolute left-[11px] top-6 bottom-0 w-px bg-border"
                aria-hidden
              />
            ) : null}
            <span
              className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-[10px] font-bold text-primary"
              aria-hidden
            >
              {index + 1}
            </span>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <h3 className="font-display font-semibold text-foreground">{stage.title}</h3>
                <ProductStatusBadge status={stage.status} />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{stage.purpose}</p>
            </div>
            {index < stages.length - 1 ? (
              <div className="flex justify-center py-2 text-muted-foreground/50 text-xs" aria-hidden>
                ↓
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}