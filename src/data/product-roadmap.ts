export type MilestoneStatus = "planned" | "in_development" | "testing" | "completed";

export type RoadmapMilestone = {
  name: string;
  status: MilestoneStatus;
  evidence: string;
};

export type RoadmapPhase = {
  id: string;
  title: string;
  milestones: RoadmapMilestone[];
};

export const milestoneStatusLabels: Record<MilestoneStatus, string> = {
  planned: "Planned",
  in_development: "In Development",
  testing: "Testing",
  completed: "Completed",
};

/**
 * Statuses follow repository evidence (routes, APIs, and the absence of contracts or deployments).
 * Nothing is Completed: each item still lacks a finished production capability.
 */
export const roadmapPhases: RoadmapPhase[] = [
  {
    id: "foundation",
    title: "Phase 1 — Platform Foundation",
    milestones: [
      {
        name: "Product architecture",
        status: "in_development",
        evidence:
          "The repository includes the web application, catalog API, and a technical architecture page. That structure is still evolving and is not a frozen production baseline.",
      },
      {
        name: "Asset registry",
        status: "in_development",
        evidence:
          "HTTP routes exist to list, read, create, and update asset and user records. There is no completed legal asset register or production record of issued instruments.",
      },
      {
        name: "Marketplace foundation",
        status: "in_development",
        evidence:
          "A marketplace UI and demonstration catalog are in the repository. Listings are labeled demonstration, and investment or payment actions are disabled.",
      },
      {
        name: "Wallet integration",
        status: "planned",
        evidence:
          "The wallet screen is a disabled demonstration control. The repository does not include a production wallet library or a live chain connection.",
      },
    ],
  },
  {
    id: "tokenization",
    title: "Phase 2 — Tokenization Infrastructure",
    milestones: [
      {
        name: "Smart contract development",
        status: "planned",
        evidence: "No smart-contract source or deployment artifacts are in this repository.",
      },
      {
        name: "Testnet deployment",
        status: "planned",
        evidence: "No testnet configuration, chain identifiers, or deployment scripts are in this repository.",
      },
      {
        name: "Asset issuance workflows",
        status: "in_development",
        evidence:
          "Issuance and issuer screens exist as demonstration interfaces. They do not complete minting, registry linkage, or a production issuance process.",
      },
      {
        name: "Compliance integration",
        status: "planned",
        evidence:
          "Compliance is described on public pages. The repository has no compliance engine, identity vendor, or policy service integration.",
      },
    ],
  },
  {
    id: "pilot",
    title: "Phase 3 — Pilot Program",
    milestones: [
      {
        name: "Asset onboarding",
        status: "planned",
        evidence: "No approved pilot assets or completed onboarding records are published from this repository.",
      },
      {
        name: "Security assessment",
        status: "planned",
        evidence: "No security assessment report or completed review is included in the repository.",
      },
      {
        name: "Investor onboarding",
        status: "planned",
        evidence:
          "Identity screens do not store production investor records.",
      },
      {
        name: "Pilot transactions",
        status: "planned",
        evidence: "No pilot transaction ledger or executed offering is recorded in this repository.",
      },
    ],
  },
  {
    id: "production",
    title: "Phase 4 — Production Expansion",
    milestones: [
      {
        name: "Production deployment",
        status: "planned",
        evidence:
          "The public website and catalog API can be deployed. Production settlement, issuance, and investor accounts are not deployed.",
      },
      {
        name: "Additional asset classes",
        status: "planned",
        evidence: "Marketplace categories are demonstration formats, not additional live asset classes.",
      },
      {
        name: "Institutional integrations",
        status: "planned",
        evidence: "No institutional custody, transfer-agent, or fund-admin integration is present in the repository.",
      },
      {
        name: "Platform scalability",
        status: "planned",
        evidence: "No completed capacity, multi-region, or scale program is documented as finished in the repository.",
      },
    ],
  },
];