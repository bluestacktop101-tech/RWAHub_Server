/** Leadership profile — only populate optional fields from verified sources. */
export type LeadershipProfile = {
  id: string;
  fullName: string;
  position: string;
  photo: string;
  biography: string | null;
  experience: string[];
  responsibilities: string[];
  linkedInUrl: string | null;
};