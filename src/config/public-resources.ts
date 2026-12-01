export type ResourcePublicationStatus = "published" | "not_published";

export type PublicResource = {
  id: string;
  title: string;
  description: string;
  /** In-app route when content is published as a page */
  route: string;
  status: ResourcePublicationStatus;
  /** Only set when a real file is hosted and approved for download */
  downloadUrl?: string;
  /** ISO date string — only when genuinely known */
  publishedAt?: string;
};

/** Public catalog of resources. No fake PDFs or invented publication dates. */
export const publicResources: PublicResource[] = [
  {
    id: "whitepaper",
    title: "Assetora Whitepaper V1.0",
    description: "Protocol design for issuance, rights, custody, and settlement. Download the PDF. Not an offer to sell any security or digital asset.",
    route: "/resources/whitepaper",
    status: "published",
    downloadUrl: "/documents/Assetora-Whitepaper-V1.0.pdf",
  },
  {
    id: "company-profile",
    title: "Company Profile",
    description: "Corporate overview, mission, and capability scope.",
    route: "/company/about",
    status: "published",
  },
  {
    id: "product-documentation",
    title: "Product Documentation",
    description: "Proposed pilot scope and the difference from what the site runs today.",
    route: "/resources/product-documentation",
    status: "published",
  },
  {
    id: "technical-documentation",
    title: "Technical Documentation",
    description: "Architecture, components, and deployment model.",
    route: "/technology/technical-architecture",
    status: "published",
  },
  {
    id: "roadmap",
    title: "Product Roadmap",
    description: "Milestone summaries tied to platform scope.",
    route: "/resources/roadmap",
    status: "published",
  },
  {
    id: "developer-documentation",
    title: "Developer Documentation",
    description: "How the current application and server routes are organized.",
    route: "/resources/developer-documentation",
    status: "published",
  },
  {
    id: "api-reference",
    title: "API Reference",
    description: "HTTP routes implemented by the catalog server.",
    route: "/resources/api-reference",
    status: "published",
  },
  {
    id: "insights",
    title: "Company Insights",
    description: "Authoritative links to careers, architecture, and corporate pages.",
    route: "/resources/insights",
    status: "published",
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    description: "Common questions about platform scope and listings.",
    route: "/resources/faq",
    status: "published",
  },
];

export function getPublicResource(id: string) {
  return publicResources.find((r) => r.id === id);
}