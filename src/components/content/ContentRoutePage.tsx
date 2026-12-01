import { getSitePage } from "@/content/site-pages";
import StandardContentPage from "@/components/content/StandardContentPage";

export default function ContentRoutePage({ pageId }: { pageId: string }) {
  const page = getSitePage(pageId);
  if (!page) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-muted-foreground">
        Page configuration not found.
      </div>
    );
  }
  return <StandardContentPage page={page} />;
}