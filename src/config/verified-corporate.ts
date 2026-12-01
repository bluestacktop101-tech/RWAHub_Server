/**
 * Verified corporate facts only — safe for public display.
 * Add fields here after internal confirmation; do not invent registration or license data.
 */
export const verifiedCorporate = {
  legalName: "RWAHub",
  brandName: "RWAHub",
  productName: "Assetora",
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
  operationalCapabilities: [
    "Assetora Market preview with demonstration listings",
    "Catalog and records services for assets and users",
    "Careers and administration for authorized operators",
  ],
} as const;