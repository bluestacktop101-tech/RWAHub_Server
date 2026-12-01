import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { whitepaperSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/whitepaper")({
  component: WhitepaperPage,
  head: () =>
    pageSeo(
      "Assetora Whitepaper V1.0 — RWAHub",
      "Assetora Whitepaper V1.0: protocol design for real-world asset issuance, custody, and marketplace access. Not an offer to sell any security or digital asset.",
    ),
});

function WhitepaperPage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="Assetora Whitepaper V1.0"
      lede="Protocol design and economic model for Assetora, RWAHub’s platform for real-world asset issuance and marketplace access. This page is not an offer to sell any security or digital asset."
      downloadHref="/documents/Assetora-Whitepaper-V1.0.pdf"
      downloadLabel="Download PDF"
      sections={whitepaperSections}
    />
  );
}