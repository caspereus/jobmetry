import type { JSONContent } from "@tiptap/react";

export type CvContentV1 = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  experience: Array<{
    id: string;
    company: string;
    title: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    school: string;
    degree: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  skills: string;
};

export type CvContent = {
  version: 2;
  doc: JSONContent;
  /** Resume layout preset used when the document was created. */
  templateSlug?: string;
};

export type UserCv = {
  id: string;
  userId: string;
  title: string;
  content: CvContent;
  /** Present when a public share link is enabled. */
  shareToken: string | null;
  createdAt: string;
  updatedAt: string;
};

export type UserCvSummary = {
  id: string;
  title: string;
  preview: string;
  doc: JSONContent;
  templateSlug?: string;
  shareToken: string | null;
  updatedAt: string;
  createdAt: string;
};

/** Public, read-only payload for recruiter share links. */
export type SharedCv = {
  title: string;
  content: CvContent;
  updatedAt: string;
};
