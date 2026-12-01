import { Link } from "@tanstack/react-router";
import { FileText, FileWarning } from "lucide-react";
import { publicResources } from "@/config/public-resources";

export default function ResourcesHub() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {publicResources.map((resource) => (
        <article
          key={resource.id}
          className="flex flex-col rounded-xl border border-border bg-card p-5 hover:border-primary/30 transition-colors"
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <FileText className="h-5 w-5 text-primary shrink-0" aria-hidden />
            <span
              className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                resource.status === "published"
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-amber-50 text-amber-900"
              }`}
            >
              {resource.status === "published" ? "Published" : "Not published"}
            </span>
          </div>
          <h2 className="font-display font-semibold text-foreground">{resource.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{resource.description}</p>
          {resource.publishedAt ? (
            <p className="mt-2 text-xs text-muted-foreground">Published {resource.publishedAt}</p>
          ) : null}
          {resource.status === "not_published" ? (
            <p className="mt-3 flex items-start gap-1.5 text-xs text-amber-900">
              <FileWarning className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden />
              No downloadable file. Summary page only.
            </p>
          ) : null}
          <Link to={resource.route} className="mt-4 text-sm font-semibold text-primary hover:underline">
            {resource.status === "published" ? "Open" : "View status"}
          </Link>
          {resource.downloadUrl ? (
            <a href={resource.downloadUrl} className="mt-1 text-xs text-muted-foreground hover:text-primary">
              Download
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}