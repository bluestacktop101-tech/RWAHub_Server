import { Link } from "@tanstack/react-router";
import { ArrowRight, FileWarning } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import ProductStatusBadge from "@/components/ProductStatusBadge";
import CapabilityGrid from "@/components/CapabilityGrid";
import type { SitePageContent } from "@/content/site-pages";

export default function StandardContentPage({
  page,
  children,
}: {
  page: SitePageContent;
  children?: React.ReactNode;
}) {
  return (
    <PageLayout>
      <section className="border-b border-border">
        <div className="page-frame pt-12 pb-10 md:pt-16">
          {page.publication === "not_yet_published" ? (
            <div className="mb-8 flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 text-sm text-foreground">
              <FileWarning className="h-5 w-5 shrink-0 text-amber-700" aria-hidden />
              <div>
                <p className="font-semibold">Not yet published</p>
                <p className="mt-1 text-muted-foreground leading-relaxed">
                  This resource is not available for download. The summary below describes intended scope only.
                </p>
              </div>
            </div>
          ) : null}

          <SectionHeader
            tag={page.tag}
            title={page.title}
            highlight={page.highlight}
            description={page.description}
          />

          {page.productStatus ? (
            <div className="-mt-6 mb-2">
              <ProductStatusBadge status={page.productStatus} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-padding">
        <div className="page-frame">
          <div className="grid gap-5 md:grid-cols-2">
            {page.sections.map((section) => (
              <article key={section.heading} className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold text-foreground">{section.heading}</h2>
                <p className="mt-3 text-lg text-foreground leading-relaxed">{section.body}</p>
                {section.bullets?.length ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-2 text-lg text-foreground leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          {page.showCapabilities ? (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-8">Platform capability status</h2>
              <CapabilityGrid showDisclaimer />
            </div>
          ) : null}

          {children}

          {page.related?.length ? (
            <nav className="mt-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-4">Continue</p>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {page.related.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-semibold text-foreground hover:border-primary/40"
                    >
                      {item.label}
                      <ArrowRight size={16} className="text-primary" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </section>
    </PageLayout>
  );
}
