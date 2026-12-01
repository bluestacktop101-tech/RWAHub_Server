import { createFileRoute } from "@tanstack/react-router";
import DocumentArticle from "@/components/resources/DocumentArticle";
import { developerDocSections } from "@/content/rwahub-documents";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/resources/developer-documentation")({
  component: DeveloperDocumentationPage,
  head: () =>
    pageSeo(
      "Developer Documentation — RWAHub",
      "How the current RWAHub application and server routes are organized, and which proposed services are not deployed.",
    ),
});

function DeveloperDocumentationPage() {
  return (
    <DocumentArticle
      kicker="Resources"
      title="Developer documentation"
      lede="Integration notes for the Assetora application and catalog services."
      sections={developerDocSections}
    />
  );
}