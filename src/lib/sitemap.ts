import { getApprovedJobs } from "@/data/approved-jobs";
import { marketplaceAssets } from "@/data/marketplace-assets";
import { absoluteUrl } from "@/lib/seo";

const STATIC_PATHS = [
  "/",
  "/company/about",
  "/company/leadership",
  "/company/careers",
  "/company/contact",
  "/platform/overview",
  "/platform/tokenization",
  "/platform/marketplace",
  "/platform/investor-dashboard",
  "/platform/issuance",
  "/app",
  "/app/investor",
  "/app/issuer",
  "/app/portfolio",
  "/app/wallet",
  "/app/browse",
  "/app/transactions",
  "/app/issuance",
  "/app/identity",
  "/app/notifications",
  "/app/settings",
  "/app/admin",
  "/solutions/investors",
  "/solutions/issuers",
  "/solutions/institutions",
  "/solutions/asset-managers",
  "/technology/blockchain-infrastructure",
  "/technology/technical-architecture",
  "/technology/smart-contracts",
  "/technology/security",
  "/technology/compliance",
  "/resources",
  "/resources/whitepaper",
  "/resources/documentation",
  "/resources/product-documentation",
  "/resources/developer-documentation",
  "/resources/api-reference",
  "/resources/roadmap",
  "/resources/insights",
  "/resources/faq",
  "/legal",
  "/legal/terms",
  "/legal/privacy",
  "/legal/risk-disclosure",
  "/legal/cookie-policy",
  "/legal/regulatory",
  "/legal/investor-eligibility",
  "/apply",
] as const;

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function sitemapPaths() {
  const jobs = getApprovedJobs().map((job) => `/company/careers/${job.slug}`);
  const assets = marketplaceAssets.map((asset) => `/platform/marketplace/${asset.slug}`);
  return [...STATIC_PATHS, ...jobs, ...assets];
}

export function renderSitemap() {
  const body = sitemapPaths()
    .map((path) => `  <url><loc>${escapeXml(absoluteUrl(path))}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}