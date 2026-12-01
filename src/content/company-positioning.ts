export type ProductStatus = "operational" | "in_development" | "planned";

export const productStatusLabels: Record<ProductStatus, string> = {
  operational: "Operational",
  in_development: "In development",
  planned: "Planned",
};

export const companyPositioning =
  "RWAHub is a blockchain technology company based in Miami. Assetora, its flagship product, is the infrastructure for real-world asset tokenization, fractional ownership, and marketplace access.";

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
    title: "Assetora Fraction",
    description: "Token supply models, holder records, and participation rules for subdivided economic interest in underlying assets.",
    status: "in_development",
  },
  {
    id: "marketplace",
    title: "Assetora Market",
    description: "A working catalog preview for asset discovery. Listings are demonstration records. Investment and secondary trading are planned.",
    status: "operational",
  },
  {
    id: "portfolio",
    title: "Assetora portfolio",
    description: "Consolidated position views, activity history, and distribution reporting for end investors and asset sponsors.",
    status: "planned",
  },
  {
    id: "issuance",
    title: "Assetora Mint",
    description: "Issuer tooling and server APIs for creating, updating, and governing asset records across the platform lifecycle.",
    status: "in_development",
  },
  {
    id: "settlement",
    title: "Assetora Exchange",
    description: "Settlement rails that reconcile transfers against on-chain state and off-chain legal records.",
    status: "planned",
  },
  {
    id: "compliance",
    title: "Assetora Verify",
    description: "Investor eligibility, identity checks, and jurisdiction-aware controls embedded in onboarding and transaction paths.",
    status: "in_development",
  },
  {
    id: "institutional",
    title: "Assetora Vault",
    description: "Physical custody coordination, inventory records, and release procedures for assets held against issued interests.",
    status: "planned",
  },
];

export const productStatusDisclaimer =
  "Operational means the capability is available in the current release. In development means the work is underway. Planned means the capability is on the roadmap and is not yet offered.";