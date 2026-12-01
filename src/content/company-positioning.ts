export type ProductStatus = "operational" | "in_development" | "planned";

export const productStatusLabels: Record<ProductStatus, string> = {
  operational: "Operational",
  in_development: "In development",
  planned: "Planned",
};

export const companyPositioning =
  "RWA Hub is a blockchain technology company building infrastructure for real-world asset tokenization, fractional ownership, digital asset management, and compliant asset transactions.";

export const capabilityAreas: {
  id: string;
  title: string;
  description: string;
  status: ProductStatus;
}[] = [
  {
    id: "tokenization",
    title: "Real-world asset tokenization",
    description: "On-chain and off-chain workflows that represent asset rights with defined metadata, supply, and disclosure fields.",
    status: "in_development",
  },
  {
    id: "fractional",
    title: "Fractional ownership infrastructure",
    description: "Token supply models, holder records, and participation rules for subdivided economic interest in underlying assets.",
    status: "in_development",
  },
  {
    id: "marketplace",
    title: "Digital asset marketplace",
    description: "Catalog and listing surfaces for asset discovery, with standardized categories, documentation references, and listing status.",
    status: "operational",
  },
  {
    id: "portfolio",
    title: "Investor portfolio management",
    description: "Consolidated position views, activity history, and distribution reporting for end investors and asset sponsors.",
    status: "planned",
  },
  {
    id: "issuance",
    title: "Asset issuance and administration",
    description: "Issuer tooling and server APIs for creating, updating, and governing asset records across the platform lifecycle.",
    status: "in_development",
  },
  {
    id: "settlement",
    title: "Blockchain-based settlement",
    description: "Settlement rails that reconcile transfers against on-chain state and off-chain legal records.",
    status: "planned",
  },
  {
    id: "compliance",
    title: "Compliance infrastructure",
    description: "Investor eligibility, identity checks, and jurisdiction-aware controls embedded in onboarding and transaction paths.",
    status: "in_development",
  },
  {
    id: "institutional",
    title: "Institutional asset management solutions",
    description: "Multi-entity workflows, delegated administration, and reporting interfaces for sponsors and service providers.",
    status: "planned",
  },
];

export const productStatusDisclaimer =
  "Capabilities marked Operational are available in the current platform release. In development items are actively being built; Planned items are on the product roadmap and not yet offered.";