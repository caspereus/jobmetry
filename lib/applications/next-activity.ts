import type { ApplicationStatus } from "@/types/applications";

const NEXT_ACTIVITY_BY_STATUS: Record<ApplicationStatus, string> = {
  wishlist: "Research role and company",
  preparing: "Finish application materials",
  applied: "Follow up on application",
  screening: "Prepare for recruiter screen",
  assessment: "Complete take home or test",
  interviewing: "Prepare for interview",
  waiting: "Check in with recruiter",
  offer: "Review and negotiate offer",
  accepted: "Complete onboarding steps",
  rejected: "Reflect and apply lessons",
  ghosted: "Send a final follow up",
  withdrawn: "Archive related notes",
  archived: "No action needed",
};

export function getNextActivityLabel(
  status: ApplicationStatus,
  notes: string | null,
): string {
  const trimmedNotes = notes?.trim();

  if (trimmedNotes) {
    const firstLine = trimmedNotes.split("\n")[0]?.trim();
    if (firstLine) {
      return firstLine.length > 72 ? `${firstLine.slice(0, 69)}…` : firstLine;
    }
  }

  return NEXT_ACTIVITY_BY_STATUS[status];
}
