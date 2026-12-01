import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { breadcrumbJsonLd, organizationJsonLd, absoluteUrl } from "@/lib/seo";

import appCss from "../styles.css?url";

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600&family=Inter:wght@400;500;600&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: ({ matches }) => {
    const pathname = matches[matches.length - 1]?.pathname || "/";
    const privatePath = pathname.startsWith("/admin") || pathname.startsWith("/server-log");
    const breadcrumb = breadcrumbJsonLd(pathname);
    const scripts = [
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationJsonLd()),
      },
    ];
    if (breadcrumb) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb),
      });
    }
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "RWA Hub" },
        { property: "og:url", content: absoluteUrl(pathname) },
        { property: "og:image", content: absoluteUrl("/logo.png") },
        { name: "twitter:card", content: "summary" },
        ...(privatePath ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      ],
      links: [
        { rel: "canonical", href: absoluteUrl(pathname) },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: FONT_STYLESHEET },
        { rel: "stylesheet", href: appCss },
      ],
      scripts,
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: RootError,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootError({ error }: { error: Error }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">This page could not be displayed</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message || "An unexpected error occurred."}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function RootComponent() {
  return <Outlet />;
}
