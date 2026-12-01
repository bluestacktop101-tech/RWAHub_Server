/**
 * CONFIDENTIAL — not imported by public routes or client bundles intended for visitors.
 * Store references to business plans, PRDs, and internal-only drafts here when needed by admin tools.
 */
export const internalDocuments = {
  businessPlans: [
    {
      title: "Luxvora business plan, adapted source",
      path: "Blockvora/Luxvora_Business_Plan.docx",
      classification: "Internal. Financial scenarios are planning estimates, not RWA Hub results.",
    },
  ],
  productRequirements: [
    {
      title: "Luxvora product requirements, adapted source",
      path: "Blockvora/PRD.docx",
      owner: "Internal. Public pages carry a summary only.",
    },
  ],
  unreleasedPublications: [
    {
      title: "Non-disclosure agreement",
      notes: "Template with blank parties and Swiss governing law. Not an approved RWA Hub agreement and not published.",
    },
  ],
} as const;