export type MarketplaceCategory =
  | "Real Estate"
  | "Private Credit"
  | "Commodities"
  | "Precious Metals"
  | "Luxury Assets"
  | "Infrastructure"
  | "Investment Funds";

export type RiskClass = "Conservative" | "Moderate" | "Elevated" | "Speculative";

export type MarketplaceAsset = {
  id: string;
  slug: string;
  name: string;
  category: MarketplaceCategory;
  location: string;
  /** Display label for valuation — demonstration assets use illustrative values */
  valuationLabel: string;
  tokenizationStatus: "Not issued" | "In configuration" | "Catalog demonstration";
  ownershipStructure: string;
  blockchainNetwork: "Not deployed" | "Planned EVM testnet" | "N/A (off-chain catalog)";
  investorEligibility: string;
  riskClassification: RiskClass;
  isDemonstration: true;
  shortDescription: string;
  overview: string;
  legalOwnership: string;
  tokenizationStructure: string;
  documentation: string[];
  issuerInformation: string;
  custodyInformation: string;
  investmentRisks: string[];
  fees: string;
  transferRestrictions: string;
  redemptionConditions: string;
  imageUrl?: string;
};

/** All listings are demonstration assets until verified offering documentation is on file. */
export const marketplaceAssets: MarketplaceAsset[] = [
  {
    id: "demo-re-001",
    slug: "miami-commercial-demo",
    name: "Miami Commercial Property",
    category: "Real Estate",
    location: "Miami, FL, United States",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative SPV / series structure (not filed)",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Subject to issuer rules and jurisdiction — not offered via this demo",
    riskClassification: "Elevated",
    isDemonstration: true,
    shortDescription: "Commercial real estate catalog record.",
    overview:
      "Demonstration record showing how commercial property fields appear in the marketplace. No title, appraisal, or offering document is attached.",
    legalOwnership: "Not specified. Demonstration listing.",
    tokenizationStructure: "Fractional token fields are illustrative. No live token contract.",
    documentation: ["No verified offering memorandum", "No title commitment on file"],
    issuerInformation: "Sponsor details are withheld on this demonstration listing.",
    custodyInformation: "Custody not applicable for demonstration catalog entries.",
    investmentRisks: ["Illustrative data only", "No liquidity", "Regulatory status unverified"],
    fees: "Fees are not shown on demonstration listings.",
    transferRestrictions: "Investment and transfer disabled for demonstration assets.",
    redemptionConditions: "Not applicable.",
    imageUrl: "/assets/real-estate/villa-1.jpg.svg",
  },
  {
    id: "demo-pc-001",
    slug: "private-credit-demo",
    name: "Private Credit Facility",
    category: "Private Credit",
    location: "United States",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative loan participation format",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Accreditation and eligibility per final offering — not enabled here",
    riskClassification: "Elevated",
    isDemonstration: true,
    shortDescription: "Private credit category demonstration with standardized risk and eligibility fields.",
    overview: "Shows how private credit instruments could be represented in the catalog without asserting live debt exposure.",
    legalOwnership: "No loan agreement or assignment documentation attached.",
    tokenizationStructure: "Participation tokens are conceptual in this demo.",
    documentation: ["No credit agreement summary on file"],
    issuerInformation: "Demonstration sponsor only.",
    custodyInformation: "Servicing and custody partners not designated.",
    investmentRisks: ["Credit risk (if live)", "Illustrative terms only", "No payment rails enabled"],
    fees: "Not specified for demo.",
    transferRestrictions: "Transfers disabled.",
    redemptionConditions: "Not applicable to demo.",
  },
  {
    id: "demo-co-001",
    slug: "energy-commodity-demo",
    name: "Energy Commodity Basket",
    category: "Commodities",
    location: "Global",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative warehouse / entitlement structure",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Commodity eligibility rules apply when offered — not active",
    riskClassification: "Moderate",
    isDemonstration: true,
    shortDescription: "Commodity catalog record.",
    overview: "Catalog demonstration for commodities. No storage receipts or exchange connectivity.",
    legalOwnership: "Not documented for demo.",
    tokenizationStructure: "Token supply fields are UI samples only.",
    documentation: ["No warehouse receipt", "No assayer certificate"],
    issuerInformation: "Demonstration only.",
    custodyInformation: "Physical custody not assigned.",
    investmentRisks: ["Commodity price volatility", "Demonstration listing"],
    fees: "Not published.",
    transferRestrictions: "Disabled for demo.",
    redemptionConditions: "Not applicable.",
  },
  {
    id: "demo-pm-001",
    slug: "allocated-metals-demo",
    name: "Allocated Precious Metals",
    category: "Precious Metals",
    location: "Switzerland",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative allocated bullion account",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Not offered",
    riskClassification: "Moderate",
    isDemonstration: true,
    shortDescription: "Precious metals catalog record.",
    overview: "Demonstrates metadata layout for bullion-backed structures without verified vault statements.",
    legalOwnership: "No bailment or storage agreement on file.",
    tokenizationStructure: "One-token-one-gram mapping is illustrative.",
    documentation: ["No vault attestation"],
    issuerInformation: "Demonstration issuer.",
    custodyInformation: "Vault partner not confirmed publicly.",
    investmentRisks: ["Spot price risk", "Custody counterparty risk if live", "Demonstration listing"],
    fees: "Not specified.",
    transferRestrictions: "Disabled.",
    redemptionConditions: "Redemption workflow not implemented.",
    imageUrl: "/assets/jewelry/diamond-ring-1.jpg",
  },
  {
    id: "demo-lux-001",
    slug: "luxury-collectible-demo",
    name: "Luxury Collectible",
    category: "Luxury Assets",
    location: "Geneva, Switzerland",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative title / custody for high-value movable asset",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Not offered",
    riskClassification: "Speculative",
    isDemonstration: true,
    shortDescription: "Luxury asset category card derived from catalog schema samples.",
    overview: "Watch and collectible-style fields without verified authentication reports.",
    legalOwnership: "No provenance dossier attached.",
    tokenizationStructure: "NFT or fractional fields are UI samples only.",
    documentation: ["No third-party authentication on file"],
    issuerInformation: "Demonstration sponsor.",
    custodyInformation: "Insured custody not assigned.",
    investmentRisks: ["Authentication risk", "Illiquid secondary market", "Demonstration listing"],
    fees: "Not specified.",
    transferRestrictions: "Disabled.",
    redemptionConditions: "Physical delivery not configured.",
    imageUrl: "/assets/watches/rolex-daytona.jpg",
  },
  {
    id: "demo-inf-001",
    slug: "renewable-infrastructure-demo",
    name: "Renewable Infrastructure Project",
    category: "Infrastructure",
    location: "European Union",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative project finance SPV",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Institutional eligibility when offered — not enabled",
    riskClassification: "Elevated",
    isDemonstration: true,
    shortDescription: "Infrastructure catalog record.",
    overview: "Shows infrastructure metadata without verified offtake or concession agreements.",
    legalOwnership: "No concession or PPA documentation attached.",
    tokenizationStructure: "Cash-flow token model is conceptual in demo.",
    documentation: ["No independent engineering report on file"],
    issuerInformation: "Demonstration project sponsor.",
    custodyInformation: "Cash accounts not linked.",
    investmentRisks: ["Construction and operating risk", "Regulatory change", "Demonstration listing"],
    fees: "Not specified.",
    transferRestrictions: "Disabled.",
    redemptionConditions: "Not applicable.",
  },
  {
    id: "demo-fund-001",
    slug: "tokenized-fund-demo",
    name: "Tokenized Fund Sleeve",
    category: "Investment Funds",
    location: "United States",
    valuationLabel: "Illustrative reference only",
    tokenizationStatus: "Catalog demonstration",
    ownershipStructure: "Illustrative fund share / tokenized class",
    blockchainNetwork: "Not deployed",
    investorEligibility: "Qualified investor rules apply when offered",
    riskClassification: "Moderate",
    isDemonstration: true,
    shortDescription: "Fund category demonstration without NAV feeds or transfer agent integration.",
    overview: "Represents how a registered fund or exempt offering might appear in the catalog.",
    legalOwnership: "No prospectus or PPM attached.",
    tokenizationStructure: "ERC-20-style fields are illustrative; no deployed contract in production.",
    documentation: ["No offering circular on file"],
    issuerInformation: "Administrator details are withheld on this demonstration listing.",
    custodyInformation: "Transfer agent / fund admin not connected.",
    investmentRisks: ["Fund strategy risk", "No live NAV", "Demonstration listing"],
    fees: "Fees are not shown on demonstration listings.",
    transferRestrictions: "Disabled.",
    redemptionConditions: "Redemption gates not configured.",
    imageUrl: "/assets/art/abstract-1.jpg",
  },
];

export function getMarketplaceAsset(slug: string): MarketplaceAsset | undefined {
  return marketplaceAssets.find((a) => a.slug === slug || a.id === slug);
}

export const marketplaceCategories: MarketplaceCategory[] = [
  "Real Estate",
  "Private Credit",
  "Commodities",
  "Precious Metals",
  "Luxury Assets",
  "Infrastructure",
  "Investment Funds",
];