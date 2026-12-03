export type ProfileLink = {
  label: string;
  url: string;
};

export type ProfileExperience = {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  sortOrder: number;
};

export type ProfileEducation = {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  sortOrder: number;
};

/** Owner-facing curated public profile (includes draft / unpublished). */
export type OwnerPublicProfile = {
  userId: string;
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  avatarUrl: string | null;
  links: ProfileLink[];
  skills: string[];
  featuredCvId: string | null;
  isPublished: boolean;
  experience: ProfileExperience[];
  education: ProfileEducation[];
  createdAt: string;
  updatedAt: string;
};

/** Public, read-only payload for /u/[username]. */
export type SharedPublicProfile = {
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  avatarUrl: string | null;
  links: ProfileLink[];
  skills: string[];
  featuredCvShareToken: string | null;
  featuredCvTitle: string | null;
  experience: ProfileExperience[];
  education: ProfileEducation[];
  updatedAt: string;
};
