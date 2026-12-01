import { motion } from "framer-motion";
import ProductStatusBadge from "@/components/ProductStatusBadge";
import { capabilityAreas, productStatusDisclaimer } from "@/content/company-positioning";

type CapabilityGridProps = {
  showDisclaimer?: boolean;
  compact?: boolean;
};

export default function CapabilityGrid({ showDisclaimer = true, compact = false }: CapabilityGridProps) {
  return (
    <div>
      {showDisclaimer ? (
        <p className="mb-8 text-center text-sm text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          {productStatusDisclaimer}
        </p>
      ) : null}
      <div
        className={`grid gap-5 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-2"}`}
      >
        {capabilityAreas.map((area, i) => (
          <motion.article
            key={area.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-semibold text-foreground pr-2">{area.title}</h3>
              <ProductStatusBadge status={area.status} />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}