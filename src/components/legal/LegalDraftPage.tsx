import { Link } from "@tanstack/react-router";
import PageLayout from "@/components/PageLayout";
import { legalDrafts } from "@/content/legal-drafts";

export default function LegalDraftPage({ draftId }: { draftId: keyof typeof legalDrafts }) {
  const draft = legalDrafts[draftId];

  return (
    <PageLayout>
      <article className="section-padding">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Legal</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">{draft.title}</h1>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">{draft.summary}</p>

          <ol className="mt-10 divide-y divide-border border-y border-border">
            {draft.sections.map((section, index) => (
              <li key={section.heading} className="py-5">
                <h2 className="text-base font-semibold text-foreground">
                  {index + 1}. {section.heading}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{section.intent}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-muted-foreground">
            Related structures:{" "}
            <Link to="/legal/terms" className="text-primary hover:underline">Terms</Link>
            {" · "}
            <Link to="/legal/privacy" className="text-primary hover:underline">Privacy</Link>
            {" · "}
            <Link to="/legal/risk-disclosure" className="text-primary hover:underline">Risk</Link>
            {" · "}
            <Link to="/legal/cookie-policy" className="text-primary hover:underline">Cookies</Link>
            {" · "}
            <Link to="/legal/regulatory" className="text-primary hover:underline">Regulatory</Link>
            {" · "}
            <Link to="/legal/investor-eligibility" className="text-primary hover:underline">Eligibility</Link>
          </p>
        </div>
      </article>
    </PageLayout>
  );
}