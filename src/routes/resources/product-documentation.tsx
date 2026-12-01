import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { productDocSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/product-documentation")({
  component: ProductDocumentationPage,
  head: () =>
    pageSeo(
      "Product Documentation — RWA Hub",
      "Public summary of proposed RWA Hub product scope. The full requirements document is internal.",
    ),
});

function ProductDocumentationPage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="Product documentation"
      lede="Proposed product scope for a controlled pilot, alongside what the website actually runs today."
      sections={productDocSections}
    />
  );
}