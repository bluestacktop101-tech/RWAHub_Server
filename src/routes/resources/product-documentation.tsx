import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { productDocSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/product-documentation")({
  component: ProductDocumentationPage,
  head: () =>
    pageSeo(
      "Product Documentation — RWAHub",
      "Public summary of Assetora: Market, Mint, Verify, Vault, Fraction, and Exchange.",
    ),
});

function ProductDocumentationPage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="Product documentation"
      lede="Assetora modules, including the working marketplace preview and the investment and trading functions that remain planned."
      sections={productDocSections}
    />
  );
}