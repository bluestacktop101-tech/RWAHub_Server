export type LegalDraft = {
  id: string;
  title: string;
  summary: string;
  sections: { heading: string; intent: string }[];
};

export const legalDrafts: Record<string, LegalDraft> = {
  terms: {
    id: "terms",
    title: "Terms of Service",
    summary: "Terms governing use of the RWAHub website and related software.",
    sections: [
      { heading: "Parties and acceptance", intent: "Identify the contracting entity and how a visitor accepts the terms." },
      { heading: "Website information is not an offering", intent: "State that site content is not an offer to sell or a solicitation to buy any security or digital asset." },
      { heading: "Accounts and API access", intent: "Describe separate agreements required before administrative or API use." },
      { heading: "Acceptable use", intent: "Limit misuse of the site, forms, and demonstration interfaces." },
      { heading: "Disclaimers and liability", intent: "Warranties and limits of liability for use of the website." },
      { heading: "Governing law", intent: "The law that applies to use of the website." },
    ],
  },
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    summary: "How RWAHub handles personal information from the website, contact forms, and job applications.",
    sections: [
      { heading: "Who this applies to", intent: "Visitors, people who contact the company, and job applicants." },
      { heading: "Information collected", intent: "Form fields, uploaded application files, and the approximate browser operating system submitted with job applications for compatibility analytics. Wallet detection is not performed by the application form." },
      { heading: "Purposes", intent: "Operating the site, responding to inquiries, reviewing applications, and understanding device compatibility." },
      { heading: "Sharing and retention", intent: "Vendors, legal holds, and retention periods to be specified by counsel." },
      { heading: "Rights and contact", intent: "How to request access or deletion, using the verified company contact details." },
    ],
  },
  "risk-disclosure": {
    id: "risk-disclosure",
    title: "Risk Disclosure",
    summary: "Risks of tokenized assets and platform technology.",
    sections: [
      { heading: "Not an investment offering", intent: "Separate website information from any future offering that would require its own documents." },
      { heading: "Market and liquidity", intent: "Illiquidity and price uncertainty for tokenized assets, if and when such products exist." },
      { heading: "Technology", intent: "Software, key-management, and network risks relevant to the product as built." },
      { heading: "Regulatory change", intent: "Jurisdiction-specific rules that issuers and participants must assess." },
      { heading: "Demonstration data", intent: "Marketplace samples are not performance, valuation, or funding results." },
    ],
  },
  "cookie-policy": {
    id: "cookie-policy",
    title: "Cookie Policy",
    summary: "Cookies and similar technologies used by the RWAHub website.",
    sections: [
      { heading: "What may be stored", intent: "Session and preference data required to operate the site. A cookie inventory has not been published." },
      { heading: "Categories", intent: "Strictly necessary, functional, and any analytics tools, named only after they are confirmed in production." },
      { heading: "Controls", intent: "Browser controls and any consent mechanism counsel requires." },
      { heading: "Updates", intent: "How changes to this policy are dated." },
    ],
  },
  regulatory: {
    id: "regulatory",
    title: "Regulatory Information",
    summary: "Regulatory information for RWAHub, based in Miami, Florida.",
    sections: [
      { heading: "Company location", intent: "Headquarters in Miami, Florida, as recorded in verified company information." },
      { heading: "No unpublished licenses", intent: "Do not claim broker-dealer, adviser, or money-transmitter status unless a license is verified and named." },
      { heading: "Issuer responsibility", intent: "Sponsors remain responsible for offering rules in each jurisdiction." },
      { heading: "Not legal advice", intent: "Site pages do not replace advice from qualified counsel." },
    ],
  },
  "investor-eligibility": {
    id: "investor-eligibility",
    title: "Investor Eligibility",
    summary: "Eligibility rules apply only if an offering is later approved. No offering is open on this website.",
    sections: [
      { heading: "No current offering", intent: "State that browsing this site does not make a person an investor and does not start a subscription." },
      { heading: "Future eligibility tests", intent: "Jurisdiction, investor status, and identity checks to be defined in offering documents, not on this page." },
      { heading: "No investment functionality", intent: "Purchase, subscription, and payment actions are not available on this website." },
      { heading: "Separate offering documents", intent: "Any investment would require documents beyond this website." },
    ],
  },
};