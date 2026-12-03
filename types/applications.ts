export const WORKPLACE_TYPES = ["remote", "hybrid", "onsite"] as const;
export type WorkplaceType = (typeof WORKPLACE_TYPES)[number];

export const APPLICATION_STATUSES = [
  "wishlist",
  "preparing",
  "applied",
  "screening",
  "assessment",
  "interviewing",
  "waiting",
  "offer",
  "accepted",
  "rejected",
  "ghosted",
  "withdrawn",
  "archived",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const EMPLOYMENT_TYPES = [
  "full_time",
  "part_time",
  "contract",
  "internship",
  "freelance",
  "temporary",
] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

export type Company = {
  id: string;
  userId: string;
  name: string;
  website: string | null;
  logoUrl: string | null;
  researchNotes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type JobApplication = {
  id: string;
  userId: string;
  companyId: string;
  cvId: string | null;
  position: string;
  jobUrl: string | null;
  location: string | null;
  workplaceType: WorkplaceType | null;
  employmentType: EmploymentType | null;
  source: string | null;
  appliedDate: string | null;
  currentStatus: ApplicationStatus;
  salaryMinimum: number | null;
  salaryMaximum: number | null;
  salaryCurrency: string;
  priority: number | null;
  jobDescription: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
};

export type ApplicationCvSummary = {
  id: string;
  title: string;
};

export type JobApplicationWithCompany = JobApplication & {
  company: Pick<Company, "id" | "name" | "website" | "logoUrl">;
  cv: ApplicationCvSummary | null;
};

export type ApplicationTableRow = {
  id: string;
  position: string;
  companyName: string;
  location: string | null;
  workplaceType: WorkplaceType | null;
  employmentType: EmploymentType | null;
  source: string | null;
  appliedDate: string | null;
  currentStatus: ApplicationStatus;
  salaryMinimum: number | null;
  salaryMaximum: number | null;
  salaryCurrency: string;
  priority: number | null;
  notes: string | null;
  updatedAt: string;
  nextActivity: string | null;
  href: string;
};
