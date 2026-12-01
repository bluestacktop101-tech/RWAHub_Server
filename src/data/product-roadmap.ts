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
 * Statuses follow what is available in the current Assetora release.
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
        evidence: "The public site, catalog service, and architecture documentation are available and still evolving.",
      },
      {
        name: "Asset registry",
        status: "in_development",
        evidence: "Asset and user records can be listed and updated. A completed legal register of issued instruments is not yet in place.",
      },
      {
        name: "Marketplace foundation",
        status: "in_development",
        evidence: "Assetora Market is a working preview. Listings are demonstration assets, and investment and payment are disabled.",
      },
      {
        name: "Wallet integration",
        status: "planned",
        evidence: "The wallet screen is a preview. A production wallet connection is not available.",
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
        evidence: "Production smart contracts have not been released.",
      },
      {
        name: "Testnet deployment",
        status: "planned",
        evidence: "A public testnet deployment has not been released.",
      },
      {
        name: "Asset issuance workflows",
        status: "in_development",
        evidence: "Assetora Mint screens are available as a preview. They do not complete production issuance.",
      },
      {
        name: "Compliance integration",
        status: "planned",
        evidence: "Assetora Verify is described in the product documentation. A production identity and policy service is not yet connected.",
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
        evidence: "No approved pilot assets are available for investment.",
      },
      {
        name: "Security assessment",
        status: "planned",
        evidence: "An independent security assessment has not been completed for a production release.",
      },
      {
        name: "Investor onboarding",
        status: "planned",
        evidence: "Identity screens do not store production investor records.",
      },
      {
        name: "Pilot transactions",
        status: "planned",
        evidence: "No pilot offering or transaction ledger is available.",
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
        evidence: "The website and catalog service can be deployed. Settlement, issuance, and investor accounts are not in production.",
      },
      {
        name: "Additional asset classes",
        status: "planned",
        evidence: "Marketplace categories are demonstration formats, not additional live asset classes.",
      },
      {
        name: "Institutional integrations",
        status: "planned",
        evidence: "Custody, transfer-agent, and fund-administration integrations are planned.",
      },
      {
        name: "Platform scalability",
        status: "planned",
        evidence: "A multi-region capacity program is planned and is not part of the current release.",
      },
    ],
  },
];