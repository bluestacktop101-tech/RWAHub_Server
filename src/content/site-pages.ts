import type { ProductStatus } from "@/content/company-positioning";

export type SitePageContent = {
  meta: { title: string; description: string };
  tag: string;
  title: string;
  highlight: string;
  description: string;
  publication?: "published" | "not_yet_published";
  productStatus?: ProductStatus;
  showCapabilities?: boolean;
  sections: { heading: string; body: string; bullets?: string[] }[];
  related?: { label: string; to: string }[];
};

const pages: Record<string, SitePageContent> = {
  "platform-overview": {
    meta: {
      title: "Platform Overview — RWA Hub",
      description: "Overview of RWA Hub platform modules, delivery status, and scope for real-world asset infrastructure.",
    },
    tag: "Platform",
    title: "Platform",
    highlight: "overview",
    description:
      "Modular infrastructure for tokenization, marketplace access, issuance APIs, and planned investor and settlement services.",
    showCapabilities: true,
    sections: [
      {
        heading: "Scope",
        body: "RWA Hub combines catalog services, administrative APIs, and client sync for distributed deployments. Capabilities are labeled Operational, In development, or Planned on this site.",
      },
      {
        heading: "Current release",
        body: "The marketplace catalog and records API are in production use. Tokenization workflows, compliance modules, and settlement interfaces are on active development or roadmap tracks.",
      },
    ],
    related: [
      { label: "Marketplace", to: "/platform/marketplace" },
      { label: "Asset Tokenization", to: "/platform/tokenization" },
    ],
  },
  "platform-tokenization": {
    meta: {
      title: "Asset Tokenization — RWA Hub",
      description: "Tokenization workflows and data models for real-world assets on RWA Hub.",
    },
    tag: "Platform",
    title: "Asset",
    highlight: "tokenization",
    description: "Represent economic interest in real-world assets through structured digital instruments.",
    productStatus: "in_development",
    sections: [
      {
        heading: "Instrument model",
        body: "Assets carry metadata for category, supply, listing type, validation state, and disclosure references aligned with catalog records.",
        bullets: [
          "Fractional and whole-token representations",
          "Validator and sponsorship fields",
          "Media and document URL slots",
        ],
      },
      {
        heading: "Delivery status",
        body: "Issuer-facing configuration and end-to-end mint or registry linkage remain in development. Marketplace publication of structured records is operational.",
      },
    ],
    related: [{ label: "Asset Issuance", to: "/platform/issuance" }],
  },
  "platform-investor-dashboard": {
    meta: {
      title: "Investor Dashboard — RWA Hub",
      description: "Planned investor portfolio and activity views on RWA Hub.",
    },
    tag: "Platform",
    title: "Investor",
    highlight: "dashboard",
    description: "Consolidated participation views, activity history, and reporting for eligible investors.",
    productStatus: "planned",
    sections: [
      {
        heading: "Intended functionality",
        body: "The investor dashboard will surface positions, corporate actions, and document trails once portfolio management modules reach production.",
        bullets: [
          "Holdings by asset class and listing",
          "Event and distribution history",
          "Eligibility and jurisdiction indicators",
        ],
      },
      {
        heading: "Availability",
        body: "This product is on the roadmap and is not offered in the current platform release. Marketplace browsing remains available via the catalog.",
      },
    ],
    related: [{ label: "Marketplace", to: "/platform/marketplace" }],
  },
  "platform-issuance": {
    meta: {
      title: "Asset Issuance — RWA Hub",
      description: "Issuance and administration APIs for asset sponsors on RWA Hub.",
    },
    tag: "Platform",
    title: "Asset",
    highlight: "issuance",
    description: "Create, update, and govern asset records through administrative APIs and internal tools.",
    productStatus: "in_development",
    sections: [
      {
        heading: "Records API",
        body: "Authenticated paths support asset and user record creation, retrieval, and patch operations for approved clients.",
      },
      {
        heading: "Governance",
        body: "Validation states, listing controls, and media rewriting integrate with the catalog sync service used by connected applications.",
      },
    ],
    related: [
      { label: "Asset Tokenization", to: "/platform/tokenization" },
      { label: "Documentation", to: "/resources/documentation" },
    ],
  },
  "solutions-investors": {
    meta: {
      title: "Solutions for Investors — RWA Hub",
      description: "How investors use RWA Hub marketplace and planned portfolio services.",
    },
    tag: "Solutions",
    title: "For",
    highlight: "investors",
    description: "Structured discovery of tokenized asset listings subject to eligibility and regulation.",
    sections: [
      {
        heading: "Today",
        body: "Investors can review marketplace catalog entries with status, reference pricing fields, and illustrative disclosure slots. Participation mechanics depend on issuer and jurisdiction.",
      },
      {
        heading: "Roadmap",
        body: "Portfolio dashboards, activity feeds, and distribution reporting are planned capabilities, not current product.",
      },
    ],
    related: [{ label: "Marketplace", to: "/platform/marketplace" }],
  },
  "solutions-issuers": {
    meta: {
      title: "Solutions for Asset Issuers — RWA Hub",
      description: "Issuance, catalog publication, and administration for asset sponsors.",
    },
    tag: "Solutions",
    title: "For asset",
    highlight: "issuers",
    description: "Sponsor onboarding, record administration, and marketplace publication.",
    sections: [
      {
        heading: "Issuer workflow",
        body: "Sponsors work with RWA Hub to configure asset records, supply parameters, and listing metadata before publication to the catalog.",
      },
      {
        heading: "Partnership",
        body: "New asset classes and pilot programs are initiated through the contact team with scoped compliance review.",
      },
    ],
    related: [{ label: "Contact", to: "/company/contact" }],
  },
  "solutions-institutions": {
    meta: {
      title: "Solutions for Institutions — RWA Hub",
      description: "Institutional access, administration, and integration paths on RWA Hub.",
    },
    tag: "Solutions",
    title: "For",
    highlight: "institutions",
    description: "Multi-entity administration and integration for banks, broker-dealers, and asset servicers.",
    productStatus: "planned",
    sections: [
      {
        heading: "Scope",
        body: "Institutional solutions cover delegated administration, audit exports, and service-provider integrations. These capabilities are planned and not yet productized.",
      },
      {
        heading: "Engagement",
        body: "Institutions may discuss pilots and technical integration requirements via the partnerships contact channel.",
      },
    ],
    related: [{ label: "Contact", to: "/company/contact" }],
  },
  "solutions-asset-managers": {
    meta: {
      title: "Solutions for Asset Managers — RWA Hub",
      description: "Asset manager tooling for tokenized products on RWA Hub.",
    },
    tag: "Solutions",
    title: "For asset",
    highlight: "managers",
    description: "Lifecycle tools for managers administering tokenized sleeves and feeder structures.",
    productStatus: "planned",
    sections: [
      {
        heading: "Target users",
        body: "Registered investment advisers, fund administrators, and asset managers seeking standardized digital wrappers for eligible holdings.",
      },
      {
        heading: "Status",
        body: "Reporting interfaces and manager consoles are on the product roadmap. Catalog and API services may support early integrations under agreement.",
      },
    ],
    related: [{ label: "Platform Overview", to: "/platform/overview" }],
  },
  "tech-blockchain": {
    meta: {
      title: "Blockchain Infrastructure — RWA Hub",
      description: "Catalog, sync, and planned on-chain settlement services.",
    },
    tag: "Technology",
    title: "Blockchain",
    highlight: "infrastructure",
    description: "HTTP services for catalog distribution with planned chain-facing settlement modules.",
    sections: [
      {
        heading: "Operational services",
        body: "Health, sync, records, and administrative routes run on the Nitro server bundle. Clients synchronize catalog JSON and operational telemetry.",
        bullets: ["GET /health", "POST /sync", "Records routes for assets and users"],
      },
      {
        heading: "Settlement layer",
        body: "On-chain observers and transfer finality are planned; they are not production dependencies for the current catalog release.",
      },
    ],
    related: [{ label: "Technical Architecture", to: "/technology/technical-architecture" }],
  },
  "tech-architecture": {
    meta: {
      title: "Technical Architecture — RWA Hub",
      description: "Application architecture for the RWA Hub web client and API tier.",
    },
    tag: "Technology",
    title: "Technical",
    highlight: "architecture",
    description: "TanStack Start client, Nitro API routes, and file-backed catalog with optional Supabase for operational data.",
    sections: [
      {
        heading: "Client",
        body: "The public site is a React application with file-based routing, server functions for admin and hiring flows, and static marketing content.",
      },
      {
        heading: "API tier",
        body: "Catalog logic is centralized in a shared module consumed by Vite dev middleware and production Nitro route handlers.",
      },
      {
        heading: "Data",
        body: "Bundled catalog JSON ships with deployments. Writable logs and optional Supabase tables back hiring, cwd telemetry, and admin features where configured.",
      },
    ],
    related: [{ label: "Documentation", to: "/resources/documentation" }],
  },
  "tech-smart-contracts": {
    meta: {
      title: "Smart Contracts — RWA Hub",
      description: "Planned on-chain contract architecture for RWA Hub.",
    },
    tag: "Technology",
    title: "Smart",
    highlight: "contracts",
    description: "Contract interfaces for issuance, transfer restrictions, and settlement reconciliation.",
    productStatus: "planned",
    sections: [
      {
        heading: "Design intent",
        body: "Token contracts will reflect off-chain legal records with upgrade and pause patterns subject to governance review. No production contract addresses are published on this site.",
      },
      {
        heading: "Audit",
        body: "Third-party smart contract audits will be referenced here when contracts are deployed and verified. None are published today.",
      },
    ],
    related: [{ label: "Security", to: "/technology/security" }],
  },
  "tech-security": {
    meta: {
      title: "Security — RWA Hub",
      description: "Security controls for RWA Hub applications and APIs.",
    },
    tag: "Technology",
    title: "Platform",
    highlight: "security",
    description: "Access control, logging, and secure development practices for public and administrative paths.",
    sections: [
      {
        heading: "Application security",
        body: "Admin and hiring routes require server-configured credentials. Public API routes expose only catalog operations appropriate for client sync.",
        bullets: [
          "Service role keys held server-side only",
          "HttpOnly session patterns for log review where enabled",
          "No storage of user secrets in client bundles",
        ],
      },
      {
        heading: "Roadmap",
        body: "Formal penetration testing summaries will be published when completed. External audit reports are not yet available.",
      },
    ],
    related: [{ label: "Compliance", to: "/technology/compliance" }],
  },
  "tech-compliance": {
    meta: {
      title: "Compliance — RWA Hub",
      description: "Compliance-oriented design for onboarding and transaction controls.",
    },
    tag: "Technology",
    title: "Compliance",
    highlight: "infrastructure",
    description: "KYC, AML, and jurisdiction-aware policy embedding for regulated offerings.",
    productStatus: "in_development",
    sections: [
      {
        heading: "Design principles",
        body: "Eligibility checks and document retention hooks are integrated into application flows as modules mature. RWA Hub provides technology, not legal advice.",
      },
      {
        heading: "Issuer responsibility",
        body: "Issuers remain responsible for offering exemptions, disclosures, and market conduct in each jurisdiction.",
      },
    ],
    related: [{ label: "Regulatory Information", to: "/legal/regulatory" }],
  },
  "resources-whitepaper": {
    meta: {
      title: "Whitepaper — RWA Hub",
      description: "RWA Hub protocol and platform whitepaper publication status.",
    },
    tag: "Resources",
    title: "Protocol",
    highlight: "whitepaper",
    description: "Technical and economic design document for the RWA Hub platform.",
    publication: "not_yet_published",
    sections: [
      {
        heading: "Publication status",
        body: "The whitepaper is being prepared and is not available for download. This page will link to a PDF and revision history when published.",
      },
      {
        heading: "Interim materials",
        body: "Until publication, refer to the Platform Overview, Technical Architecture, and Roadmap pages for accurate delivery status.",
      },
    ],
    related: [
      { label: "Roadmap", to: "/resources/roadmap" },
      { label: "Platform Overview", to: "/platform/overview" },
    ],
  },
  "resources-documentation": {
    meta: {
      title: "Documentation — RWA Hub",
      description: "Developer and operator documentation for RWA Hub.",
    },
    tag: "Resources",
    title: "Product",
    highlight: "documentation",
    description: "API reference, deployment guides, and integration manuals.",
    publication: "not_yet_published",
    sections: [
      {
        heading: "Publication status",
        body: "A consolidated documentation site is not yet published. Operational behavior of sync and records routes is summarized under Technology pages.",
      },
      {
        heading: "What exists today",
        body: "Engineering teams deploying private instances use in-repository catalog modules and route handlers. A public OpenAPI bundle will be released when documentation is published.",
      },
    ],
    related: [{ label: "Technical Architecture", to: "/technology/technical-architecture" }],
  },
  "resources-product-documentation": {
    meta: {
      title: "Product Documentation — RWA Hub",
      description: "Product capability documentation and publication status.",
    },
    tag: "Resources",
    title: "Product",
    highlight: "documentation",
    description: "End-user and operator guides for RWA Hub product surfaces.",
    publication: "not_yet_published",
    sections: [
      {
        heading: "Publication status",
        body: "Product documentation is not yet published as a consolidated guide. Platform Overview and in-app demo areas describe current scope.",
      },
      {
        heading: "Available today",
        body: "See Platform Overview, Marketplace catalog behavior, and the /app demo shell for labeled operational versus planned capabilities.",
      },
    ],
    related: [
      { label: "Platform Overview", to: "/platform/overview" },
      { label: "Resources hub", to: "/resources" },
    ],
  },
  "resources-developer-documentation": {
    meta: {
      title: "Developer Documentation — RWA Hub",
      description: "Integration and deployment documentation for developers.",
    },
    tag: "Resources",
    title: "Developer",
    highlight: "documentation",
    description: "Environment setup, sync patterns, and deployment notes.",
    publication: "not_yet_published",
    sections: [
      {
        heading: "Publication status",
        body: "A public developer portal is not yet published. Private deployments use in-repository modules documented under Technology pages.",
      },
      {
        heading: "Interim reference",
        body: "Technical Architecture and Security pages summarize components without exposing confidential internal PRDs.",
      },
    ],
    related: [
      { label: "Technical Architecture", to: "/technology/technical-architecture" },
      { label: "API Reference", to: "/resources/api-reference" },
    ],
  },
  "resources-api-reference": {
    meta: {
      title: "API Reference — RWA Hub",
      description: "HTTP API reference publication status.",
    },
    tag: "Resources",
    title: "API",
    highlight: "reference",
    description: "Catalog, records, and administration HTTP endpoints.",
    publication: "not_yet_published",
    sections: [
      {
        heading: "Publication status",
        body: "An OpenAPI bundle and interactive reference are not yet published. Behavior of deployed catalog routes is summarized under Technical Architecture.",
      },
      {
        heading: "Operational endpoints",
        body: "Production instances expose documented sync and records routes when configured. Schemas are not fabricated on this page.",
      },
    ],
    related: [
      { label: "Technical Architecture", to: "/technology/technical-architecture" },
      { label: "Developer Documentation", to: "/resources/developer-documentation" },
    ],
  },
  "resources-roadmap": {
    meta: {
      title: "Roadmap — RWA Hub",
      description: "Product development milestones and delivery status.",
    },
    tag: "Resources",
    title: "Product",
    highlight: "roadmap",
    description: "Milestone summaries tied to documented platform scope.",
    sections: [
      {
        heading: "Milestones",
        body: "Roadmap items use the same Operational / In development / Planned labels as platform capabilities. We do not publish revenue or growth targets on this page.",
        bullets: [
          "Digital asset marketplace — Operational",
          "Platform sync and records API — Operational",
          "Tokenization and issuance workflows — In development",
          "Compliance and investor onboarding — In development",
          "Blockchain settlement — Planned",
        ],
      },
    ],
    related: [{ label: "Platform Overview", to: "/platform/overview" }],
  },
  "resources-insights": {
    meta: {
      title: "Insights — RWA Hub",
      description: "Company updates and practical entry points for RWA Hub stakeholders.",
    },
    tag: "Resources",
    title: "Company",
    highlight: "insights",
    description: "Curated links to careers, architecture, and corporate information. We do not publish fabricated news or performance data.",
    sections: [
      {
        heading: "Updates",
        body: "Formal press releases and research notes will appear here when issued. Currently, the following internal pages are the authoritative sources:",
        bullets: [
          "Careers — open engineering and operations roles",
          "Technical Architecture — system overview",
          "About Us — company scope and capability labels",
        ],
      },
    ],
    related: [
      { label: "Careers", to: "/company/careers" },
      { label: "About Us", to: "/company/about" },
    ],
  },
  "resources-faq": {
    meta: {
      title: "FAQ — RWA Hub",
      description: "Frequently asked questions about RWA Hub products and policies.",
    },
    tag: "Resources",
    title: "Frequently asked",
    highlight: "questions",
    description: "Common questions about platform scope, listings, and resources.",
    sections: [
      {
        heading: "What does RWA Hub provide?",
        body: "RWA Hub builds software infrastructure for tokenized real-world assets: catalog, APIs, and administration tooling. We are not a registered broker-dealer or investment adviser unless separately disclosed.",
      },
      {
        heading: "Can I invest through this website?",
        body: "Marketplace pages may show illustrative listings. An investment requires issuer documentation, eligibility, and applicable regulation. Yields and funding progress on demo listings are not verified performance.",
      },
      {
        heading: "Where are the whitepaper and API docs?",
        body: "The whitepaper and consolidated documentation are not yet published. Pages for those resources explain status explicitly.",
      },
      {
        heading: "How is feature availability shown?",
        body: "Operational, In development, and Planned badges appear across the site. Treat only Operational items as part of the current production release.",
      },
    ],
    related: [{ label: "Risk Disclosure", to: "/legal/risk-disclosure" }],
  },
  "legal-terms": {
    meta: {
      title: "Terms of Service — RWA Hub",
      description: "Terms governing use of RWA Hub websites and services.",
    },
    tag: "Legal",
    title: "Terms of",
    highlight: "service",
    description: "Last updated: 2026. Governs access to rwahubassets.com and related properties operated by RWA Hub.",
    sections: [
      {
        heading: "Acceptance",
        body: "By using this site you agree to these terms. If you do not agree, discontinue use of the services.",
      },
      {
        heading: "No offer",
        body: "Content is for information only and does not constitute an offer to sell or solicitation to buy securities or digital assets unless accompanied by formal offering documents.",
      },
      {
        heading: "Accounts and API use",
        body: "Administrative and API access is provided under separate agreement. Client credentials must not be shared or embedded in public applications.",
      },
      {
        heading: "Limitation",
        body: "Services are provided as-is within the scope documented on this site. Liability is limited to the maximum extent permitted by applicable law.",
      },
    ],
  },
  "legal-privacy": {
    meta: {
      title: "Privacy Policy — RWA Hub",
      description: "How RWA Hub handles personal information.",
    },
    tag: "Legal",
    title: "Privacy",
    highlight: "policy",
    description: "Summary of data practices for website visitors, applicants, and platform users.",
    sections: [
      {
        heading: "Data we collect",
        body: "We may collect contact details submitted through forms, hiring application materials stored in configured databases, and technical logs such as client paths transmitted to secured endpoints where enabled.",
      },
      {
        heading: "Use",
        body: "Information is used to operate the platform, respond to inquiries, process applications, and improve security. We do not sell personal information.",
      },
      {
        heading: "Retention",
        body: "Retention periods follow operational need and applicable law. Applicants may request deletion subject to legal holds.",
      },
    ],
  },
  "legal-risk": {
    meta: {
      title: "Risk Disclosure — RWA Hub",
      description: "Risk factors for digital and tokenized real-world assets.",
    },
    tag: "Legal",
    title: "Risk",
    highlight: "disclosure",
    description: "Important risks associated with tokenized assets and platform technology.",
    sections: [
      {
        heading: "Market and liquidity",
        body: "Tokenized assets may be illiquid. Prices may be volatile. Secondary trading may be limited or unavailable.",
      },
      {
        heading: "Technology",
        body: "Blockchain systems involve smart contract, key management, and network risks. Software defects or third-party failures may cause loss.",
      },
      {
        heading: "Regulatory",
        body: "Rules vary by jurisdiction and may change. Issuers and investors are responsible for compliance with local law.",
      },
      {
        heading: "No guarantee",
        body: "Illustrative yields, funding percentages, or valuations on demo listings are not guarantees of future performance.",
      },
    ],
  },
  "legal-regulatory": {
    meta: {
      title: "Regulatory Information — RWA Hub",
      description: "Regulatory posture and disclosures for RWA Hub.",
    },
    tag: "Legal",
    title: "Regulatory",
    highlight: "information",
    description: "RWA Hub provides financial technology. Regulatory status depends on product and jurisdiction.",
    sections: [
      {
        heading: "Corporate",
        body: "RWA Hub is headquartered in Miami, Florida. Specific licenses or registrations applying to products or entities will be disclosed in offering materials where required.",
      },
      {
        heading: "Issuer obligations",
        body: "Asset sponsors must determine applicable securities, commodities, and money-transmission rules before using platform tooling to support an offering.",
      },
      {
        heading: "No legal advice",
        body: "Information on this site is not legal, tax, or investment advice. Consult qualified professionals before transacting.",
      },
    ],
  },
};

export function getSitePage(id: string): SitePageContent | undefined {
  return pages[id];
}