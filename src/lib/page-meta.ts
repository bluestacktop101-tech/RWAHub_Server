import type { SitePageContent } from "@/content/site-pages";
import { pageSeo } from "@/lib/seo";

export function pageMetaHead(page: SitePageContent) {
  return pageSeo(page.meta.title, page.meta.description);
}