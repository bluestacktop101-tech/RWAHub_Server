import { verifiedCorporate } from "@/config/verified-corporate";
import { getJobBySlug } from "@/data/approved-jobs";
import { getMarketplaceAsset } from "@/data/marketplace-assets";

const SITE_ORIGIN = verifiedCorporate.publicWebsite.replace(/\/$/, "");

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized === "/" ? "" : normalized}` || SITE_ORIGIN;
}

export function pageSeo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: verifiedCorporate.legalName,
    url: SITE_ORIGIN,
    logo: absoluteUrl("/logo.png"),
    email: verifiedCorporate.contactEmail,
    telephone: "+1-908-409-3770",
    address: {
      "@type": "PostalAddress",
      addressLocality: verifiedCorporate.headquartersCity,
      addressRegion: verifiedCorporate.headquartersRegion,
      addressCountry: "US",
    },
    sameAs: [verifiedCorporate.linkedInUrl],
  };
}

const SEGMENT_LABELS: Record<string, string> = {
  company: "Company",
  about: "About",
  careers: "Careers",
  leadership: "Leadership",
  contact: "Contact",
  platform: "Platform",
  overview: "Overview",
  tokenization: "Asset tokenization",
  marketplace: "Marketplace",
  issuance: "Asset issuance",
  "investor-dashboard": "Investor dashboard",
  technology: "Technology",
  "blockchain-infrastructure": "Blockchain infrastructure",
  "technical-architecture": "Technical architecture",
  "smart-contracts": "Smart contracts",
  security: "Security",
  compliance: "Compliance",
  solutions: "Solutions",
  investors: "Investors",
  issuers: "Asset issuers",
  institutions: "Institutions",
  "asset-managers": "Asset managers",
  resources: "Resources",
  whitepaper: "Assetora Whitepaper V1.0",
  documentation: "Documentation",
  "product-documentation": "Product documentation",
  "developer-documentation": "Developer documentation",
  "api-reference": "API reference",
  roadmap: "Roadmap",
  insights: "Insights",
  faq: "FAQ",
  legal: "Legal",
  terms: "Terms of Service",
  privacy: "Privacy Policy",
  "risk-disclosure": "Risk Disclosure",
  "cookie-policy": "Cookie Policy",
  regulatory: "Regulatory Information",
  "investor-eligibility": "Investor Eligibility",
  app: "Application",
  apply: "Apply",
};

function labelForSegment(parts: string[], index: number) {
  const part = parts[index];
  if (parts[0] === "company" && parts[1] === "careers" && index === 2) {
    return getJobBySlug(part)?.title ?? part;
  }
  if (parts[0] === "platform" && parts[1] === "marketplace" && index === 2) {
    return getMarketplaceAsset(part)?.name ?? part;
  }
  return SEGMENT_LABELS[part] ?? part.replace(/-/g, " ");
}

export function breadcrumbTrail(pathname: string) {
  const clean = pathname.split("?")[0].replace(/\/$/, "") || "/";
  const crumbs = [{ name: "Home", path: "/" }];
  if (clean === "/") return crumbs;
  const parts = clean.split("/").filter(Boolean);
  let acc = "";
  parts.forEach((part, index) => {
    acc += `/${part}`;
    crumbs.push({ name: labelForSegment(parts, index), path: acc });
  });
  return crumbs;
}

export function breadcrumbJsonLd(pathname: string) {
  const crumbs = breadcrumbTrail(pathname);
  if (crumbs.length < 2) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}