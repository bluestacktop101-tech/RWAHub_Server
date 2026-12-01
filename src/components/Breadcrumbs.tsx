import { Link, useRouterState } from "@tanstack/react-router";
import { sitemapPaths } from "@/lib/sitemap";
import { breadcrumbTrail } from "@/lib/seo";

const linkable = new Set(sitemapPaths());

export default function Breadcrumbs() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const crumbs = breadcrumbTrail(pathname);
  if (crumbs.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-background">
      <ol className="page-frame py-3 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden>/</span> : null}
              {last || !linkable.has(crumb.path) ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-foreground" : undefined}>
                  {crumb.name}
                </span>
              ) : (
                <Link to={crumb.path} activeOptions={{ exact: true }} className="hover:text-primary">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}