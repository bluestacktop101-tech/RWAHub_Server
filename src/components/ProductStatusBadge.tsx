import type { ProductStatus } from "@/content/company-positioning";
import { productStatusLabels } from "@/content/company-positioning";

const styles: Record<ProductStatus, string> = {
  operational: "bg-emerald-50 text-emerald-800 border-emerald-200",
  in_development: "bg-amber-50 text-amber-900 border-amber-200",
  planned: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function ProductStatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${styles[status]}`}
    >
      {productStatusLabels[status]}
    </span>
  );
}