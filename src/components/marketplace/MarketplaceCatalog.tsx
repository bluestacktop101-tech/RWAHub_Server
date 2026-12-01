import { useMemo, useState } from "react";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import AssetCard from "@/components/marketplace/AssetCard";
import { marketplaceAssets, marketplaceCategories } from "@/data/marketplace-assets";
import { pageSeo } from "@/lib/seo";

export default function MarketplaceCatalog() {
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (category === "All") return marketplaceAssets;
    return marketplaceAssets.filter((a) => a.category === category);
  }, [category]);

  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Platform"
            title="Asset"
            highlight="marketplace"
            description="Browse demonstration listings by category. All assets below are catalog samples without verified offering documentation. Investment and payment actions are disabled."
          />

          <div className="flex flex-wrap gap-2 mb-10">
            {["All", ...marketplaceCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                  category === cat
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p role="status" className="text-sm text-muted-foreground">
              No demonstration listings in this category.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((asset) => (
                <AssetCard key={asset.id} asset={asset} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

export const marketplaceHead = pageSeo(
  "Marketplace — RWA Hub",
  "Asset marketplace with demonstration listings across seven asset categories. Investment actions are disabled.",
);