import { createFileRoute } from "@tanstack/react-router";
import MarketplaceCatalog, { marketplaceHead } from "@/components/marketplace/MarketplaceCatalog";

export const Route = createFileRoute("/platform/marketplace")({
  component: MarketplaceCatalog,
  head: () => marketplaceHead,
});