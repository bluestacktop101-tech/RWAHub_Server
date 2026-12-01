import type { ReactNode } from "react";
import { Linkedin } from "lucide-react";
import type { LeadershipProfile } from "@/types/leadership";

export default function LeadershipProfileCard({ profile }: { profile: LeadershipProfile }) {
  return (
    <article className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="shrink-0 mx-auto sm:mx-0">
            <div className="w-28 h-28 rounded-xl overflow-hidden border border-border bg-secondary">
              <img
                src={profile.photo}
                alt={profile.fullName}
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1 min-w-0 text-center sm:text-left">
            <h2 className="font-display text-xl font-semibold text-foreground">{profile.fullName}</h2>
            <p className="text-primary text-sm font-medium mt-1">{profile.position}</p>
            {profile.linkedInUrl ? (
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-sm text-muted-foreground hover:text-primary"
              >
                <Linkedin size={16} aria-hidden />
                LinkedIn profile
              </a>
            ) : (
              <p className="text-xs text-muted-foreground mt-3">Individual LinkedIn profile not published.</p>
            )}
          </div>
        </div>

        <Section
          title="Biography"
          content={
            profile.biography ?? (
              <p className="text-sm text-muted-foreground italic">
                Biography not published. Only verified leadership information appears on this site.
              </p>
            )
          }
        />
        <Section
          title="Professional experience"
          content={
            profile.experience.length > 0 ? (
              <ul className="list-disc ml-5 space-y-1 text-sm text-muted-foreground">
                {profile.experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground italic">Professional history not published.</p>
            )
          }
        />
        <Section
          title="Responsibilities"
          content={
            profile.responsibilities.length > 0 ? (
              <ul className="list-disc ml-5 space-y-1 text-sm text-muted-foreground">
                {profile.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                Role-specific responsibilities not published beyond position title.
              </p>
            )
          }
        />
      </div>
    </article>
  );
}

function Section({ title, content }: { title: string; content: ReactNode }) {
  return (
    <div className="mt-8 pt-6 border-t border-border first:border-0 first:pt-0 first:mt-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="mt-3">{content}</div>
    </div>
  );
}