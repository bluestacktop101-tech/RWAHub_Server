import ContentRoutePage from "@/components/content/ContentRoutePage";
import { getSitePage } from "@/content/site-pages";
import { pageMetaHead } from "@/lib/page-meta";

export function contentRouteOptions(pageId: string) {
  const page = getSitePage(pageId);
  return {
    component: () => <ContentRoutePage pageId={pageId} />,
    head: () => (page ? pageMetaHead(page) : {}),
  };
}