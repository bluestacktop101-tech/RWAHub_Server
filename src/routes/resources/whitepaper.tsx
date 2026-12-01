import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { whitepaperSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/whitepaper")({
  component: WhitepaperPage,
  head: () =>
    pageSeo(
      "Whitepaper — RWA Hub",
      "RWA Hub design summary for real-world asset issuance and marketplace infrastructure. Not a live offering.",
    ),
});

function WhitepaperPage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="Whitepaper"
      lede="Design summary for issuing and administering digital interests in real-world assets. This page is the published text. A separate PDF is not hosted."
      sections={whitepaperSections}
    />
  );
}