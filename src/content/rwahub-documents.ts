import { verifiedCorporate } from "@/config/verified-corporate";

export type DocSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export const whitepaperSections: DocSection[] = [
  {
    heading: "Introduction",
    paragraphs: [
      "Assetora is RWAHub’s platform for issuing and administering digital interests in high-value physical assets. The design brings asset verification, token issuance, fractional ownership, and restricted secondary trading into one marketplace.",
      "Token balances and settlement records can be verified on-chain. Enforceable ownership, physical custody, and asset verification depend on legal and operational arrangements outside the blockchain.",
      "Initial candidate assets include real estate, luxury watches, and fine jewelry, with art and collectibles under consideration. Launch scope depends on legal, custody, and commercial readiness. This edition describes the development-stage protocol. Token issuance and secondary trading are not yet offered on this website.",
    ],
  },
  {
    heading: "RWAHub",
    paragraphs: [
      `${verifiedCorporate.legalName} is a technology company based in ${verifiedCorporate.headquartersCity}, ${verifiedCorporate.headquartersRegion}, ${verifiedCorporate.headquartersCountry}. Public contact is ${verifiedCorporate.contactEmail}. The website is ${verifiedCorporate.publicWebsite}.`,
      "Executive leadership is Robert Beasock, Founder; John O'Connor, Co-Founder; and Mykhailo Liashenko, Chief Technology Officer.",
    ],
  },
  {
    heading: "The Assetora ecosystem",
    paragraphs: [
      "Assetora is organized into six modules that share one asset identifier. That identifier links legal documents, custody status, token issuance, and marketplace records. Access is governed by the policy for each asset.",
    ],
    bullets: [
      "Assetora Market — discovery, listings, and the portfolio experience",
      "Assetora Mint — approved issuance and asset metadata",
      "Assetora Verify — identity, provenance, and valuation workflows",
      "Assetora Vault — physical custody coordination and records",
      "Assetora Fraction — eligible fractional interests",
      "Assetora Exchange — secondary trading and settlement",
    ],
  },
  {
    heading: "Rights and fractional ownership",
    paragraphs: [
      "An asset may be held through a special purpose vehicle or another approved legal arrangement. Tokens may represent contractual claims, beneficial interests, or other defined rights. They do not automatically convey direct physical title.",
      "Before issuance, the governing documents define ownership, voting, distributions, fees, sale authority, insolvency treatment, transfer eligibility, and dispute jurisdiction. The blockchain records token balances. Legal instruments determine enforceable rights, and custody records establish physical possession and condition.",
      "A watch appraised at $100,000 and represented by 10,000 units at $10 each is a simplified example before fees. It is not a live listing, an appraisal, or a distribution offer.",
    ],
  },
  {
    heading: "Verification, custody, and the marketplace",
    paragraphs: [
      "Onboarding begins with evidence of title, seller identity, provenance, encumbrances, condition, jurisdiction, and proposed valuation. Incomplete records stay outside issuance. Independent specialists support verification where appropriate. An appraisal is not a guaranteed sale price.",
      "Wallet control does not imply possession of the underlying asset. Custody is designed around qualified custodians, inventory controls, condition reporting, and insurance terms that are disclosed before issuance.",
      "The working marketplace on this website is a catalog preview of demonstration assets. Investment, payment, and secondary trading remain planned. Assetora does not guarantee a buyer, a market price, or an immediate exit.",
    ],
  },
  {
    heading: "Protocol design",
    paragraphs: [
      "The protocol separates blockchain execution from off-chain identity, custody, and application services. Ethereum and Polygon are proposed deployment environments. Final network selection follows security, cost, and operational review.",
      "Proposed contract modules cover asset registration, token issuance, compliance checks, listing execution, escrow, and lifecycle administration. ERC-721, ERC-1155, and ERC-3643 are candidate standards. The applicable legal rights determine the standard. These contracts are not yet in production.",
      "The current website provides the Assetora Market preview, catalog services, and labeled application screens. Settlement, issuance, and investor accounts are planned.",
    ],
  },
  {
    heading: "Economic model and risks",
    paragraphs: [
      "The protocol design contemplates transaction, listing, and verification fees. No public fee schedule is in effect. Market size and revenue depend on eligible asset classes, jurisdictions, and completed operations.",
      "Tokenized assets may be illiquid, and prices can fall. Regulatory treatment depends on the asset, the legal structure, and the jurisdiction. This whitepaper is not an offer to sell any security or digital asset.",
    ],
  },
];

export const productDocSections: DocSection[] = [
  {
    heading: "Assetora product scope",
    paragraphs: [
      "Assetora is RWAHub’s flagship product for real-world asset issuance, verification, custody records, fractional interests, and marketplace access. The full product requirements remain an internal working document. This page describes the public scope.",
    ],
  },
  {
    heading: "Modules",
    paragraphs: [
      "Each module uses the Assetora name and shares the asset record used by the rest of the platform.",
    ],
    bullets: [
      "Assetora Market is the working catalog preview. Listings on the public site are demonstration assets, and investment is disabled.",
      "Assetora Mint, Assetora Verify, Assetora Vault, and Assetora Fraction are in development.",
      "Assetora Exchange, including payment and secondary trading, is planned.",
    ],
  },
  {
    heading: "Proposed first release",
    paragraphs: [
      "The first release is planned around one approved network, one approved asset structure, and one settlement asset, for a restricted group of participants. Lending, leverage, guaranteed liquidity, and cross-chain bridges are outside that scope.",
      "A proposed asset record moves from draft to submitted, under review, approved, issued, and active, and then to sale, redemption, or retirement. Reviewers do not approve their own submissions.",
    ],
  },
];

export const developerDocSections: DocSection[] = [
  {
    heading: "Current application",
    paragraphs: [
      "The public site serves the RWAHub marketing pages, the Assetora Market preview, and the Assetora application screens. Catalog and record services support asset and user administration. Credentials for those services stay on the server.",
    ],
    bullets: [
      "The marketplace preview lists demonstration assets. Invest and pay actions are disabled.",
      "Application screens for wallets, identity, issuance, and portfolios are labeled previews. They do not create production accounts.",
      "Catalog routes support health checks, catalog sync, and asset and user records.",
    ],
  },
  {
    heading: "Planned services",
    paragraphs: [
      "The Assetora architecture describes separate services for identity, asset evidence, issuance, orders, indexing, and operations. Those services, including a native token, a contract factory, and an indexer, are planned and are not part of the current release.",
    ],
  },
  {
    heading: "Integration",
    paragraphs: [
      "Partners integrate through the published catalog routes. Access credentials are issued by RWAHub and are not embedded in public clients.",
    ],
  },
];

export const apiReferenceSections: DocSection[] = [
  {
    heading: "Catalog API",
    paragraphs: [
      "The following routes are provided by the Assetora catalog service. Responses are JSON.",
    ],
    bullets: [
      "GET /health — service status and timestamp.",
      "POST /sync — catalog payload used by client synchronization.",
      "POST /getkey — deployment key for a configured client.",
      "GET /records/assets — list asset records.",
      "POST /records/assets — create an asset record.",
      "GET /records/assets/:id — one asset record.",
      "PATCH /records/assets/:id — update an asset record.",
      "GET /records/users — list user records.",
      "POST /records/users — create a user record with an id and email.",
      "GET /records/users/:id — one user record.",
      "PATCH /records/users/:id — update a user record.",
    ],
  },
  {
    heading: "Planned marketplace API",
    paragraphs: [
      "Identity status, listings, quotes, orders, holdings, and review cases are part of the Assetora Exchange design. Those endpoints are planned and are not available in the current release.",
    ],
  },
];

export const planningPhases: { period: string; objective: string }[] = [
  {
    period: "Months 0–3",
    objective:
      "Core demonstration: one asset structure, wallet authentication, registry, issuance restrictions, listings, escrow, and reconciliation. Public trading is not part of this milestone.",
  },
  {
    period: "Months 4–7",
    objective:
      "A controlled pilot after legal approval, custody arrangements, an independent review, and recovery drills.",
  },
  {
    period: "Months 8–12",
    objective:
      "Commercial release after pilot exceptions are resolved, eligibility rules are approved, and support and incident response are staffed.",
  },
  {
    period: "Months 13–24",
    objective:
      "Institutional reporting and additional asset classes after operating results, custody, and funding are in place. No token launch is committed in this horizon.",
  },
];
