import ProductStatusBadge from "@/components/ProductStatusBadge";
import type { ProductStatus } from "@/content/company-positioning";

type Topic = { name: string; summary: string; status: ProductStatus };

const topics: Topic[] = [
  { name: "System architecture", summary: "Assetora web application and catalog service.", status: "operational" },
  { name: "Blockchain integration", summary: "Planned network interfaces. Catalog synchronization is off-chain today.", status: "planned" },
  { name: "Smart contract architecture", summary: "Production token contracts are not released. ERC-20 is a candidate for fungible units.", status: "planned" },
  { name: "Assetora Mint", summary: "Asset metadata and supply fields are available. Production minting is in development.", status: "in_development" },
  { name: "Assetora Verify", summary: "Identity and eligibility checks are in development.", status: "in_development" },
  { name: "Asset registry", summary: "Catalog records for assets and users.", status: "operational" },
  { name: "Assetora Exchange", summary: "No live settlement. Trading screens are a preview.", status: "planned" },
  { name: "Data storage", summary: "Catalog records, with optional operational storage for applications and administration.", status: "operational" },
  { name: "API infrastructure", summary: "Health, catalog sync, and asset and user record routes.", status: "operational" },
  { name: "Wallet integration", summary: "Preview screen. Wallet connection is not available.", status: "planned" },
  { name: "Security architecture", summary: "Administrative access is restricted to authorized operators.", status: "operational" },
  { name: "Monitoring", summary: "Operational event logging is in development.", status: "in_development" },
];

const standards: { id: string; status: "not_deployed" | "proposed"; note: string }[] = [
  { id: "ERC-20", status: "proposed", note: "Candidate standard for fungible units. Not in production." },
  { id: "ERC-721", status: "not_deployed", note: "Candidate standard for unique assets. Not in production." },
  { id: "ERC-1155", status: "not_deployed", note: "Candidate standard for unit-based holdings. Not in production." },
  { id: "ERC-3643", status: "not_deployed", note: "Candidate standard for permissioned transfers. Not in production." },
];

export default function PlatformTechnicalOverview() {
  return (
    <div className="space-y-14">
      <DeployedArchitectureDiagram />
      <ProposedArchitectureDiagram />

      <section>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Platform components</h2>
        <div className="space-y-3">
          {topics.map((topic) => (
            <div
              key={topic.name}
              className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 rounded-lg border border-border bg-card p-4"
            >
              <div>
                <h3 className="font-medium text-foreground">{topic.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{topic.summary}</p>
              </div>
              <ProductStatusBadge status={topic.status} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-3">Token standards</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Standards are proposed or not in production until a network and contract addresses are selected.
        </p>
        <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3">Standard</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3 hidden sm:table-cell">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {standards.map((row) => (
              <tr key={row.id} className="bg-card">
                <td className="px-4 py-3 font-mono text-foreground">{row.id}</td>
                <td className="px-4 py-3 capitalize text-muted-foreground">{row.status.replace("_", " ")}</td>
                <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-3">Proposed design</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li className="list-disc ml-5">Public clients read approved summaries. Wallet signatures authorize chain actions. The application does not collect private keys.</li>
          <li className="list-disc ml-5">Legal entitlement, physical custody, and token balances are separate records. None of the three establishes the other two.</li>
          <li className="list-disc ml-5">Proposed contract modules are an asset registry, token factory, compliance checks, marketplace, escrow, and lifecycle. They are not in the current release.</li>
          <li className="list-disc ml-5">The pilot design is one EVM network, one asset structure, and one settlement asset. Ethereum and Polygon are candidates only.</li>
        </ul>
      </section>
    </div>
  );
}

function DeployedArchitectureDiagram() {
  return (
    <figure className="rounded-xl border border-border bg-card p-6">
      <figcaption className="text-xs font-semibold uppercase tracking-wider text-primary mb-4">
        Deployed infrastructure (simplified)
      </figcaption>
      <svg viewBox="0 0 720 280" className="w-full h-auto" role="img" aria-label="Deployed architecture diagram">
        <rect x="20" y="20" width="200" height="70" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <text x="120" y="55" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">
          Web client
        </text>
        <text x="120" y="72" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">
          Assetora
        </text>

        <rect x="260" y="20" width="200" height="70" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <text x="360" y="55" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">
          Catalog API
        </text>
        <text x="360" y="72" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">
          sync · records
        </text>

        <rect x="500" y="20" width="200" height="70" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <text x="600" y="55" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">
          Catalog bundle
        </text>
        <text x="600" y="72" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">
          JSON assets
        </text>

        <line x1="220" y1="55" x2="260" y2="55" stroke="currentColor" strokeOpacity="0.5" markerEnd="url(#arrow)" />
        <line x1="460" y1="55" x2="500" y2="55" stroke="currentColor" strokeOpacity="0.5" />

        <rect x="260" y="130" width="200" height="60" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <text x="360" y="165" textAnchor="middle" fill="currentColor" fontSize="12" opacity="0.85">
          Supabase (optional)
        </text>
        <text x="360" y="180" textAnchor="middle" fill="currentColor" fontSize="9" opacity="0.6">
          hiring · admin meta
        </text>

        <line x1="360" y1="90" x2="360" y2="130" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />

        <rect x="20" y="210" width="680" height="50" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.2" />
        <text x="360" y="240" textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.75">
          No production smart-contract layer in this deployment diagram
        </text>
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" fillOpacity="0.5" />
          </marker>
        </defs>
      </svg>
    </figure>
  );
}

function ProposedArchitectureDiagram() {
  return (
    <figure className="rounded-xl border border-dashed border-border bg-card/50 p-6">
      <figcaption className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Proposed architecture (not fully deployed)
      </figcaption>
      <svg viewBox="0 0 720 240" className="w-full h-auto" role="img" aria-label="Proposed architecture diagram">
        <rect x="40" y="30" width="160" height="50" rx="6" stroke="currentColor" strokeOpacity="0.3" fill="none" />
        <text x="120" y="60" textAnchor="middle" fontSize="11" fill="currentColor">
          Wallet (demo)
        </text>

        <rect x="280" y="30" width="160" height="50" rx="6" stroke="currentColor" strokeOpacity="0.3" fill="none" />
        <text x="360" y="60" textAnchor="middle" fontSize="11" fill="currentColor">
          Token contracts
        </text>

        <rect x="520" y="30" width="160" height="50" rx="6" stroke="currentColor" strokeOpacity="0.3" fill="none" />
        <text x="600" y="60" textAnchor="middle" fontSize="11" fill="currentColor">
          Settlement index
        </text>

        <rect x="160" y="130" width="400" height="80" rx="8" stroke="currentColor" strokeOpacity="0.25" fill="none" />
        <text x="360" y="165" textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.8">
          Compliance & identity services
        </text>
        <text x="360" y="185" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.55">
          KYC · policy engine · transfer rules
        </text>

        <line x1="200" y1="80" x2="280" y2="55" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="5 4" />
        <line x1="440" y1="55" x2="520" y2="55" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="5 4" />
        <line x1="360" y1="80" x2="360" y2="130" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="5 4" />
      </svg>
    </figure>
  );
}