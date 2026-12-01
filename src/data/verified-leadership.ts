import { verifiedCorporate } from "@/config/verified-corporate";
import type { LeadershipProfile } from "@/types/leadership";

function idFromName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/**
 * Public leadership records. Extended fields are null/empty until verified — never invent biographies or LinkedIn URLs.
 */
export const leadershipProfiles: LeadershipProfile[] = verifiedCorporate.leadership.map((member) => ({
  id: idFromName(member.name),
  fullName: member.name,
  position: member.role,
  photo: member.photo,
  biography: null,
  experience: [],
  responsibilities: [],
  linkedInUrl: null,
}));