import type { ProductStatus } from "@/content/company-positioning";
import {
  BarChart2,
  Building2,
  Gem,
  Landmark,
  type LucideIcon,
} from "lucide-react";

export const heroSubtitle =
  "Infrastructure for tokenizing, managing, and accessing real-world assets through blockchain technology.";

export const assetClasses: {
  icon: LucideIcon;
  name: string;
  description: string;
  note: string;
}[] = [
  {
    icon: Building2,
    name: "Real estate",
    description:
      "Commercial and residential properties with title references, valuation fields, and sponsor disclosures in the catalog model.",
    note: "Listing formats supported; not all jurisdictions or offerings are live.",
  },
  {
    icon: BarChart2,
    name: "Securities and funds",
    description:
      "Regulated fund and security wrappers represented with standardized pricing, supply, and documentation slots.",
    note: "Requires issuer compliance per market rules.",
  },
  {
    icon: Landmark,
    name: "Alternative assets",
    description:
      "Infrastructure, commodities, and specialty holdings with structured metadata and verification workflow hooks.",
    note: "Onboarding subject to asset-level due diligence.",
  },
  {
    icon: Gem,
    name: "Private credit and specialty",
    description: "Custom asset types supported through extensible category codes and issuer-defined attribute sets.",
    note: "In development for production issuance paths.",
  },
];

export const lifecycleStages: {
  step: string;
  title: string;
  description: string;
  status: ProductStatus;
}[] = [
  {
    step: "01",
    title: "Sponsor onboarding",
    description: "Collect issuer identity, asset class, and initial disclosure package.",
    status: "in_development",
  },
  {
    step: "02",
    title: "Due diligence",
    description: "Legal, operational, and data validation before issuance parameters are approved.",
    status: "in_development",
  },
  {
    step: "03",
    title: "Tokenization",
    description: "Configure supply, ownership rules, and digital representation metadata.",
    status: "in_development",
  },
  {
    step: "04",
    title: "Marketplace listing",
    description: "Publish to the catalog with status, pricing references, and investor-facing fields.",
    status: "operational",
  },
  {
    step: "05",
    title: "Administration",
    description: "Ongoing record updates, validation states, and platform distribution via APIs.",
    status: "in_development",
  },
  {
    step: "06",
    title: "Settlement",
    description: "Reconcile transfers with on-chain state and off-chain registries.",
    status: "planned",
  },
];

export const blockchainLayers: {
  title: string;
  description: string;
  status: ProductStatus;
}[] = [
  {
    title: "Catalog and sync services",
    description: "HTTP APIs for health checks, catalog sync, and client configuration used in production deployments.",
    status: "operational",
  },
  {
    title: "Record stores",
    description: "Structured asset, user, and transaction records with patchable fields for administrative clients.",
    status: "in_development",
  },
  {
    title: "Settlement interfaces",
    description: "Planned integration points for chain observers and transfer finality.",
    status: "planned",
  },
];

export const securityItems: {
  title: string;
  description: string;
  status: ProductStatus;
}[] = [
  {
    title: "Access control",
    description: "Authenticated admin paths for hiring data and operational logs; public routes scoped to catalog operations.",
    status: "operational",
  },
  {
    title: "Operational logging",
    description: "Sync and administrative events recorded for internal review.",
    status: "operational",
  },
  {
    title: "Investor eligibility",
    description: "KYC and AML checkpoints planned within onboarding and transaction flows.",
    status: "in_development",
  },
  {
    title: "Jurisdiction-aware policy",
    description: "Rules engine for offering restrictions by asset type and region.",
    status: "planned",
  },
];

export const audienceSolutions: {
  audience: string;
  title: string;
  points: string[];
}[] = [
  {
    audience: "Investors",
    title: "Structured access to tokenized assets",
    points: [
      "Browse marketplace listings with disclosure and status fields.",
      "Portfolio and activity views planned for consolidated oversight.",
      "Participation subject to eligibility and applicable regulation.",
    ],
  },
  {
    audience: "Asset issuers",
    title: "Issuance and lifecycle administration",
    points: [
      "APIs for asset record creation, updates, and validation states.",
      "Catalog publication for approved instruments.",
      "Partnership onboarding for new asset classes via the contact team.",
    ],
  },
];

export const productMilestones: {
  name: string;
  summary: string;
  status: ProductStatus;
}[] = [
  {
    name: "Digital asset marketplace",
    summary: "Public catalog UI and listing data model in production use.",
    status: "operational",
  },
  {
    name: "Platform sync and records API",
    summary: "Server routes for sync, assets, users, and operational telemetry.",
    status: "operational",
  },
  {
    name: "Tokenization and issuance workflows",
    summary: "Issuer configuration and fractional supply tooling.",
    status: "in_development",
  },
  {
    name: "Compliance and investor onboarding",
    summary: "Identity, eligibility, and policy controls across transaction paths.",
    status: "in_development",
  },
  {
    name: "Blockchain settlement",
    summary: "On-chain finality aligned with off-chain legal records.",
    status: "planned",
  },
];

export const companyInsights: {
  title: string;
  description: string;
  href: "/company/careers" | "/technology/technical-architecture" | "/company/about" | "/company/contact";
}[] = [
  {
    title: "Engineering and operations hiring",
    description: "Open roles supporting platform development and company operations.",
    href: "/company/careers",
  },
  {
    title: "Platform architecture",
    description: "How components are delivered, with status labels by capability.",
    href: "/technology/technical-architecture",
  },
  {
    title: "Company scope and governance",
    description: "Positioning, location, and product boundaries.",
    href: "/company/about",
  },
];