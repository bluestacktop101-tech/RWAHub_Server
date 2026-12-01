import type { DocSection } from "@/content/rwahub-documents";
import PageLayout from "@/components/PageLayout";

export default function DocumentArticle({
  kicker,
  title,
  lede,
  sections,
  downloadHref,
  downloadLabel,
}: {
  kicker: string;
  title: string;
  lede: string;
  sections: DocSection[];
  downloadHref?: string;
  downloadLabel?: string;
}) {
  return (
    <PageLayout>
      <article className="section-padding">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{kicker}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">{lede}</p>
          {downloadHref ? (
            <a
              href={downloadHref}
              className="mt-6 inline-flex h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-[#c44c06]"
            >
              {downloadLabel ?? "Download"}
            </a>
          ) : null}
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-foreground">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground leading-relaxed list-disc ml-5">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </article>
    </PageLayout>
  );
}