export const INTERVIEW_QUESTION_SLUGS = [
  "tell_me_about_yourself",
  "why_leaving",
  "why_this_company",
  "greatest_achievement",
  "conflict_at_work",
  "leadership_story",
  "failure_story",
  "salary_expectation",
] as const;

export type InterviewQuestionSlug = (typeof INTERVIEW_QUESTION_SLUGS)[number];

export const INTERVIEW_QUESTION_CATEGORIES = [
  "introduction",
  "motivation",
  "behavioral",
  "compensation",
] as const;

export type InterviewQuestionCategory =
  (typeof INTERVIEW_QUESTION_CATEGORIES)[number];

export const INTERVIEW_QUESTION_CATALOG: readonly {
  slug: InterviewQuestionSlug;
  category: InterviewQuestionCategory;
  sortOrder: number;
}[] = [
  { slug: "tell_me_about_yourself", category: "introduction", sortOrder: 0 },
  { slug: "why_leaving", category: "motivation", sortOrder: 1 },
  { slug: "why_this_company", category: "motivation", sortOrder: 2 },
  { slug: "greatest_achievement", category: "behavioral", sortOrder: 3 },
  { slug: "conflict_at_work", category: "behavioral", sortOrder: 4 },
  { slug: "leadership_story", category: "behavioral", sortOrder: 5 },
  { slug: "failure_story", category: "behavioral", sortOrder: 6 },
  { slug: "salary_expectation", category: "compensation", sortOrder: 7 },
] as const;

export function isInterviewQuestionSlug(
  slug: string,
): slug is InterviewQuestionSlug {
  return (INTERVIEW_QUESTION_SLUGS as readonly string[]).includes(slug);
}
