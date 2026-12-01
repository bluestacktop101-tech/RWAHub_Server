import { verifiedCorporate } from "@/config/verified-corporate";

export const documentSourceNote =
  "Adapted for RWA Hub from the Luxvora planning set version 1.0 (November 2026). Figures, schedules, and module names describe proposed design. They are not evidence that the work is built, funded, or approved for launch.";

export type DocSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export const whitepaperSections: DocSection[] = [
  {
    heading: "Introduction",
    paragraphs: [
      "RWA Hub is a development-stage platform for issuing and administering digital interests in real-world assets. The design brings asset verification, token issuance, fractional interests, and restricted secondary trading into one marketplace.",
      "Token balances can be recorded on a blockchain. Enforceable ownership, physical custody, and verification depend on legal and operational arrangements outside the chain. A token does not by itself transfer title to the underlying asset.",
      "Candidate asset classes in the source design are real estate, watches, jewelry, and collectibles. Launch scope depends on legal, custody, and commercial approval. Marketplace operations and token issuance are not live.",
    ],
  },
  {
    heading: "Company",
    paragraphs: [
      `${verifiedCorporate.legalName} is based in ${verifiedCorporate.headquartersCity}, ${verifiedCorporate.headquartersRegion}. Public contact is ${verifiedCorporate.contactEmail}. The website is ${verifiedCorporate.publicWebsite}.`,
      "Leadership published on this site is limited to verified names and roles: Robert Beasock, Founder; John O'Connor, Co-Founder; Mykhailo Liashenko, Chief Technology Officer. Biographies are not published.",
    ],
  },
  {
    heading: "Product modules",
    paragraphs: [
      "The proposed product is organized into discovery, issuance, verification, custody records, fractional interests, and secondary settlement. One asset identifier is meant to link legal documents, custody status, token issuance, and marketplace records.",
    ],
    bullets: [
      "Market — discovery, listings, and portfolio views",
      "Mint — approved issuance and asset metadata",
      "Verify — identity, provenance, and valuation workflows",
      "Vault — custody coordination and records",
      "Fraction — eligible fractional interests",
      "Exchange — secondary trading and settlement",
    ],
  },
  {
    heading: "Rights and fractional interests",
    paragraphs: [
      "An asset may be held through an approved legal arrangement. Tokens may represent contractual claims or other defined rights. Governing documents must define ownership, distributions, fees, sale authority, transfer eligibility, and dispute terms before issuance.",
      "The chain records token balances. Legal instruments determine enforceable rights. Custody records establish possession and condition. Conflicts require a documented reconciliation process.",
      "A watch priced at $100,000 and split into 10,000 units at $10 is an illustrative test fixture from the source design. It is not a live listing, appraisal, or distribution offer.",
    ],
  },
  {
    heading: "Verification, custody, and settlement",
    paragraphs: [
      "Onboarding starts with evidence of title, seller identity, provenance, encumbrances, condition, jurisdiction, and proposed valuation. Incomplete records stay out of issuance. The submitter cannot approve their own asset.",
      "Wallet control does not mean possession of the physical asset. Custody, insurance, and release rules must be approved before production issuance.",
      "A proposed trade checks eligibility, available units, price, and expiry, then settles units and payment together or reverts both. Listings do not guarantee a buyer, a price, or an exit. Auctions and a native token are not part of the initial design.",
    ],
  },
  {
    heading: "Proposed architecture",
    paragraphs: [
      "The design separates chain execution from off-chain identity, custody, and application services. Ethereum and Polygon are candidates, not a selected production network. ERC-721, ERC-1155, and ERC-3643 are candidate standards. None are deployed in this repository.",
      "The current website and catalog API are a separate, already running application. They do not implement the contract, indexer, or custody design described here.",
    ],
  },
  {
    heading: "Economic model and risks",
    paragraphs: [
      "The source design contemplates transaction, listing, and verification fees. No fee schedule is approved for RWA Hub. Revenue scenarios in the Blockvora business plan are not RWA Hub results and are not published here.",
      "Tokenized assets may be illiquid. Prices can fall. Regulatory treatment depends on the asset, the legal structure, and the jurisdiction. This page is not an offer to sell any asset or security.",
    ],
  },
];

export const productDocSections: DocSection[] = [
  {
    heading: "What this page is",
    paragraphs: [
      "This is a public summary of the proposed product requirements. The full product requirements document, business plan, and non-disclosure agreement stay internal. They are not offered for download.",
    ],
  },
  {
    heading: "Proposed pilot",
    paragraphs: [
      "The proposed first release is one approved network, one approved asset structure, and one settlement asset, for a restricted group of users. Watches are a candidate asset class, not an approved launch decision. Lending, leverage, guaranteed liquidity, and cross-chain bridges are out of scope.",
    ],
    bullets: [
      "Visitors can browse public asset details. Trading is not enabled on this website.",
      "Eligible participants would connect a wallet and complete identity checks before buying or listing.",
      "Issuers would submit assets and evidence and could see review status.",
      "Reviewers could not approve their own submissions.",
      "Administrators would use scoped actions with an audit trail.",
    ],
  },
  {
    heading: "Asset states",
    paragraphs: [
      "The proposed record moves from draft, to submitted, under review, approved, issued, active, then sale or redemption pending, and retired. Rejected submissions return for correction. Suspended assets need an authorized review before they can become active again.",
    ],
  },
  {
    heading: "What is running today",
    paragraphs: [
      "The live site includes a demonstration marketplace, a catalog and records HTTP API, and labeled application screens. Wallet connection, identity checks, issuance, and settlement on those screens are demonstrations. They do not meet the acceptance tests in the source requirements.",
    ],
  },
];

export const developerDocSections: DocSection[] = [
  {
    heading: "Current application",
    paragraphs: [
      "The public site is a TanStack Start application with Nitro server routes. Catalog data and record handlers live in the server catalog module. Supabase is used only when server environment variables are configured, for applications and administration. Service-role credentials stay on the server.",
    ],
    bullets: [
      "Client routes render the marketing site, demonstration marketplace, and /app screens.",
      "Server routes expose health, sync, key derivation, and asset and user records.",
      "Demonstration listings are not offerings. Invest and pay actions are disabled.",
    ],
  },
  {
    heading: "Proposed services",
    paragraphs: [
      "The source architecture describes separate logical modules for identity, asset evidence, issuance, orders, indexing, and operations. Those modules are not separate running services in this repository. A native token, contract factory, and indexer are not deployed.",
    ],
  },
  {
    heading: "Local development",
    paragraphs: [
      "Install dependencies and run the Vite development server with npm run dev. The catalog routes are mounted in development by the Vite server middleware and in production by the Nitro routes. Do not commit .env files or put the service-role key in a VITE_ variable.",
    ],
  },
];

export const apiReferenceSections: DocSection[] = [
  {
    heading: "Deployed HTTP API",
    paragraphs: [
      "These routes exist in the server catalog module. An OpenAPI file is not published. Responses are JSON unless noted. This list does not include private admin or server-log pages.",
    ],
    bullets: [
      "GET /health — returns status OK, the service name, and a timestamp.",
      "POST /sync — returns the catalog payload used by client sync.",
      "POST /getkey — accepts a 16-byte salt and a working directory, returns a derived key, and stores the directory server-side.",
      "GET /records/assets — lists asset records.",
      "POST /records/assets — creates an asset record.",
      "GET /records/assets/:id — returns one asset, or 404.",
      "PATCH /records/assets/:id — updates one asset, or 404.",
      "GET /records/users — lists user records.",
      "POST /records/users — creates a user. The body must include id and email.",
      "GET /records/users/:id — returns one user, or 404.",
      "PATCH /records/users/:id — updates one user and keeps the existing id and email.",
    ],
  },
  {
    heading: "Not deployed",
    paragraphs: [
      "The source architecture describes versioned endpoints for identity status, listings, quotes, orders, holdings, and review cases, with idempotency keys and signed provider callbacks. Those endpoints are not implemented.",
    ],
  },
];

export const planningPhases: { period: string; objective: string }[] = [
  {
    period: "Months 0–3",
    objective:
      "Core testnet demonstration: one pilot asset structure, wallet authentication, registry, issuance restrictions, listings, escrow, and reconciliation. Public trading is not authorized by this milestone.",
  },
  {
    period: "Months 4–7",
    objective:
      "Controlled pilot only after legal approval, custody arrangements, an independent review with no unresolved high or critical findings, and recovery drills.",
  },
  {
    period: "Months 8–12",
    objective:
      "Commercial release only after pilot exceptions are resolved, eligibility rules are approved, and support and incident response are staffed.",
  },
  {
    period: "Months 13–24",
    objective:
      "Institutional reporting, additional asset classes, and optional mobile or cross-chain work only after operating results, custody, and funding are approved. No token launch is committed.",
  },
];