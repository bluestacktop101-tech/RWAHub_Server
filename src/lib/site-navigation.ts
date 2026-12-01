export type NavLink = {
  label: string;
  to: string;
};

export type NavGroup = {
  label: string;
  links: NavLink[];
};

export const primaryNav: NavGroup[] = [
  {
    label: "Platform",
    links: [
      { label: "Platform Overview", to: "/platform/overview" },
      { label: "Asset Tokenization", to: "/platform/tokenization" },
      { label: "Marketplace", to: "/platform/marketplace" },
      { label: "Investor Dashboard", to: "/platform/investor-dashboard" },
      { label: "Platform preview", to: "/app" },
      { label: "Asset Issuance", to: "/platform/issuance" },
    ],
  },
  {
    label: "Solutions",
    links: [
      { label: "Investors", to: "/solutions/investors" },
      { label: "Asset Issuers", to: "/solutions/issuers" },
      { label: "Institutions", to: "/solutions/institutions" },
      { label: "Asset Managers", to: "/solutions/asset-managers" },
    ],
  },
  {
    label: "Technology",
    links: [
      { label: "Blockchain Infrastructure", to: "/technology/blockchain-infrastructure" },
      { label: "Technical Architecture", to: "/technology/technical-architecture" },
      { label: "Smart Contracts", to: "/technology/smart-contracts" },
      { label: "Security", to: "/technology/security" },
      { label: "Compliance", to: "/technology/compliance" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About Us", to: "/company/about" },
      { label: "Leadership", to: "/company/leadership" },
      { label: "Careers", to: "/company/careers" },
      { label: "Contact", to: "/company/contact" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Resources hub", to: "/resources" },
      { label: "Assetora Whitepaper", to: "/resources/whitepaper" },
      { label: "Product documentation", to: "/resources/product-documentation" },
      { label: "Developer documentation", to: "/resources/developer-documentation" },
      { label: "API reference", to: "/resources/api-reference" },
      { label: "Roadmap", to: "/resources/roadmap" },
      { label: "Insights", to: "/resources/insights" },
      { label: "FAQ", to: "/resources/faq" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Terms of Service", to: "/legal/terms" },
      { label: "Privacy Policy", to: "/legal/privacy" },
      { label: "Risk Disclosure", to: "/legal/risk-disclosure" },
      { label: "Cookie Policy", to: "/legal/cookie-policy" },
      { label: "Regulatory Information", to: "/legal/regulatory" },
      { label: "Investor Eligibility", to: "/legal/investor-eligibility" },
    ],
  },
];

export function isNavGroupActive(pathname: string, group: NavGroup): boolean {
  return group.links.some((link) => pathname === link.to || pathname.startsWith(`${link.to}/`));
}