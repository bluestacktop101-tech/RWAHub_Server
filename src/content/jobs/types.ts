export type JobDepartment =
  | "Business Development"
  | "Marketing"
  | "Research"
  | "Product"
  | "Design"
  | "Data"
  | "Operations"
  | "Trust";

export type JobPosting = {
  slug: string;
  title: string;
  department: JobDepartment;
  team: string;
  location: string;
  type: string;
  stage?: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  techStack?: string[];
  successLooksLike?: string[];
  hiringProcess?: string[];
  howToApply?: string[];
  open?: boolean;
  order?: number;
};
