import { milestoneStatusLabels, roadmapPhases, type MilestoneStatus } from "@/data/product-roadmap";

const statusClass: Record<MilestoneStatus, string> = {
  planned: "bg-slate-100 text-slate-700 border-slate-200",
  in_development: "bg-amber-50 text-amber-900 border-amber-200",
  testing: "bg-sky-50 text-sky-900 border-sky-200",
  completed: "bg-emerald-50 text-emerald-900 border-emerald-200",
};

export default function ProductRoadmap() {
  return (
    <div className="space-y-12">
      <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
        Statuses are Planned, In Development, Testing, or Completed, based on what this repository and approved
        company information actually show. No milestone is marked Completed.
      </p>
      {roadmapPhases.map((phase, phaseIndex) => (
        <section key={phase.id} className="border-t border-border pt-8">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-muted-foreground">{String(phaseIndex + 1).padStart(2, "0")}</span>
            <h2 className="font-display text-xl font-semibold text-foreground">{phase.title}</h2>
          </div>
          <ol className="mt-6 divide-y divide-border border border-border bg-card">
            {phase.milestones.map((milestone) => (
              <li key={milestone.name} className="grid gap-3 px-5 py-5 md:grid-cols-[minmax(0,14rem)_8.5rem_1fr] md:items-start md:gap-6">
                <h3 className="text-sm font-semibold text-foreground">{milestone.name}</h3>
                <span
                  className={`inline-flex w-fit border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusClass[milestone.status]}`}
                >
                  {milestoneStatusLabels[milestone.status]}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">{milestone.evidence}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}