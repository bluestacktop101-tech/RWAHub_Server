import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { apiReferenceSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/api-reference")({
  component: ApiReferencePage,
  head: () =>
    pageSeo(
      "API Reference — RWAHub",
      "Catalog routes for Assetora. Marketplace trading endpoints are planned and are not in this release.",
    ),
});

function ApiReferencePage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="API reference"
      lede="Routes implemented in the server catalog module."
      sections={apiReferenceSections}
    />
  );
}