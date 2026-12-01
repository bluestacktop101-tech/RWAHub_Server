import ProductStatusBadge from "@/components/ProductStatusBadge";
import type { ProductStatus } from "@/content/company-positioning";

type Topic = { name: string; summary: string; status: ProductStatus };

const topics: Topic[] = [
  { name: "System architecture", summary: "React client (TanStack Start) + Nitro API routes + bundled catalog JSON.", status: "operational" },
  { name: "Blockchain integration", summary: "Planned EVM interfaces; catalog sync is off-chain today.", status: "planned" },
  { name: "Smart contract architecture", summary: "No production token contracts published; design references ERC-20 for fungible fund units only.", status: "planned" },
  { name: "Asset tokenization engine", summary: "Record metadata and supply fields in catalog module; mint pipelines in development.", status: "in_development" },
  { name: "Identity & compliance services", summary: "Server-side admin and hiring flows; investor KYC modules in development.", status: "in_development" },
  { name: "Asset registry", summary: "File-backed catalog and REST records for assets/users.", status: "operational" },
  { name: "Transaction processing", summary: "No live on-chain settlement; demonstration UI only in /app.", status: "planned" },
  { name: "Data storage", summary: "Catalog bundle, optional Supabase for applications/admin, local logs for sync.", status: "operational" },
  { name: "API infrastructure", summary: "/health, /sync, /getkey, /records/* Nitro routes.", status: "operational" },
  { name: "Wallet integration", summary: "Demonstration connect UI without binding to production balances.", status: "planned" },
  { name: "Security architecture", summary: "Service-role keys server-side; admin password gating.", status: "operational" },
  { name: "Monitoring & observability", summary: "Sync logging and PC telemetry; formal APM not published.", status: "in_development" },
];

const standards: { id: string; status: "not_deployed" | "proposed"; note: string }[] = [
  { id: "ERC-20", status: "proposed", note: "Fungible fund or unit tokens in roadmap designs; not deployed in production repo." },
  { id: "ERC-721", status: "not_deployed", note: "Unique asset representations discussed; no verified mainnet contract in codebase." },
  { id: "ERC-1155", status: "not_deployed", note: "Semi-fungible bundles not implemented." },
  { id: "ERC-3643", status: "not_deployed", note: "Permissioned token standard referenced for compliance use cases; not integrated." },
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
          Standards are listed as proposed or not deployed unless contract code and addresses exist in the repository and
          deployment configuration.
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
          <li className="list-disc ml-5">Proposed contract modules are an asset registry, token factory, compliance checks, marketplace, escrow, and lifecycle. They are not in this repository.</li>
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
          TanStack Start
        </text>

        <rect x="260" y="20" width="200" height="70" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <text x="360" y="55" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">
          Nitro API
        </text>
        <text x="360" y="72" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">
          sync · records · getkey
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