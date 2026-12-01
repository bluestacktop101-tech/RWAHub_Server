/**
 * Verified corporate facts only — safe for public display.
 * Add fields here after internal confirmation; do not invent registration or license data.
 */
export const verifiedCorporate = {
  legalName: "RWA Hub",
  brandName: "RWA Hub",
  headquartersCity: "Miami",
  headquartersRegion: "Florida",
  headquartersCountry: "United States",
  contactEmail: "support@rwahubassets.com",
  contactPhone: "+1 (908) 409-3770",
  linkedInUrl: "https://www.linkedin.com/company/rwahubassets-io",
  publicWebsite: "https://rwahubassets.com",
  leadership: [
    { name: "Robert Beasock", role: "Founder", photo: "/team/Robert.jpg" },
    { name: "John O'Connor", role: "Co-Founder", photo: "/team/John.jpg" },
    { name: "Mykhailo Liashenko", role: "Chief Technology Officer", photo: "/team/mykhailo.jpg" },
  ],
  /** Product facts supported by the repository and deployment */
  operationalCapabilities: [
    "Digital asset marketplace catalog (demonstration listings)",
    "Catalog and records HTTP API (sync, assets, users)",
    "Hiring and admin server functions where configured",
  ],
} as const;