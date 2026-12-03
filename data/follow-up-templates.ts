export const FOLLOW_UP_CATEGORIES = [
  "follow_up_application",
  "thank_recruiter",
  "ask_interview_result",
  "reschedule_interview",
  "request_deadline_extension",
  "negotiate_offer",
  "decline_offer",
] as const;

export type FollowUpCategory = (typeof FOLLOW_UP_CATEGORIES)[number];

export const FOLLOW_UP_TEMPLATE_SLUGS = [
  "follow_up_application_polite",
  "follow_up_application_brief",
  "follow_up_application_value_add",
  "thank_recruiter_after_interview",
  "thank_recruiter_after_screening",
  "thank_recruiter_quick",
  "ask_interview_result_polite",
  "ask_interview_result_timeline",
  "ask_interview_result_brief",
  "reschedule_interview_conflict",
  "reschedule_interview_travel",
  "reschedule_interview_flexible",
  "request_deadline_extension_assignment",
  "request_deadline_extension_offer",
  "request_deadline_extension_brief",
  "negotiate_offer_call",
  "negotiate_offer_written",
  "negotiate_offer_total_comp",
  "decline_offer_grateful",
  "decline_offer_another_role",
  "decline_offer_brief",
] as const;

export type FollowUpTemplateSlug = (typeof FOLLOW_UP_TEMPLATE_SLUGS)[number];

export const FOLLOW_UP_TEMPLATE_CATALOG: readonly {
  slug: FollowUpTemplateSlug;
  category: FollowUpCategory;
  sortOrder: number;
}[] = [
  { slug: "follow_up_application_polite", category: "follow_up_application", sortOrder: 0 },
  { slug: "follow_up_application_brief", category: "follow_up_application", sortOrder: 1 },
  { slug: "follow_up_application_value_add", category: "follow_up_application", sortOrder: 2 },
  { slug: "thank_recruiter_after_interview", category: "thank_recruiter", sortOrder: 0 },
  { slug: "thank_recruiter_after_screening", category: "thank_recruiter", sortOrder: 1 },
  { slug: "thank_recruiter_quick", category: "thank_recruiter", sortOrder: 2 },
  { slug: "ask_interview_result_polite", category: "ask_interview_result", sortOrder: 0 },
  { slug: "ask_interview_result_timeline", category: "ask_interview_result", sortOrder: 1 },
  { slug: "ask_interview_result_brief", category: "ask_interview_result", sortOrder: 2 },
  { slug: "reschedule_interview_conflict", category: "reschedule_interview", sortOrder: 0 },
  { slug: "reschedule_interview_travel", category: "reschedule_interview", sortOrder: 1 },
  { slug: "reschedule_interview_flexible", category: "reschedule_interview", sortOrder: 2 },
  { slug: "request_deadline_extension_assignment", category: "request_deadline_extension", sortOrder: 0 },
  { slug: "request_deadline_extension_offer", category: "request_deadline_extension", sortOrder: 1 },
  { slug: "request_deadline_extension_brief", category: "request_deadline_extension", sortOrder: 2 },
  { slug: "negotiate_offer_call", category: "negotiate_offer", sortOrder: 0 },
  { slug: "negotiate_offer_written", category: "negotiate_offer", sortOrder: 1 },
  { slug: "negotiate_offer_total_comp", category: "negotiate_offer", sortOrder: 2 },
  { slug: "decline_offer_grateful", category: "decline_offer", sortOrder: 0 },
  { slug: "decline_offer_another_role", category: "decline_offer", sortOrder: 1 },
  { slug: "decline_offer_brief", category: "decline_offer", sortOrder: 2 },
] as const;

export function getTemplatesByCategory(category: FollowUpCategory) {
  return FOLLOW_UP_TEMPLATE_CATALOG.filter(
    (template) => template.category === category,
  ).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function isFollowUpTemplateSlug(
  value: string,
): value is FollowUpTemplateSlug {
  return (FOLLOW_UP_TEMPLATE_SLUGS as readonly string[]).includes(value);
}

export function isFollowUpCategory(value: string): value is FollowUpCategory {
  return (FOLLOW_UP_CATEGORIES as readonly string[]).includes(value);
}
