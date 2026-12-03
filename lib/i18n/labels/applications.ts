import type { Translator } from "@/lib/i18n";
import type {
  ApplicationStatus,
  EmploymentType,
  WorkplaceType,
} from "@/types/applications";

export function getApplicationStatusLabels(
  t: Translator,
): Record<ApplicationStatus, string> {
  return {
    wishlist: t("applications.status.wishlist"),
    preparing: t("applications.status.preparing"),
    applied: t("applications.status.applied"),
    screening: t("applications.status.screening"),
    assessment: t("applications.status.assessment"),
    interviewing: t("applications.status.interviewing"),
    waiting: t("applications.status.waiting"),
    offer: t("applications.status.offer"),
    accepted: t("applications.status.accepted"),
    rejected: t("applications.status.rejected"),
    ghosted: t("applications.status.ghosted"),
    withdrawn: t("applications.status.withdrawn"),
    archived: t("applications.status.archived"),
  };
}

export function getWorkplaceTypeLabels(
  t: Translator,
): Record<WorkplaceType, string> {
  return {
    remote: t("applications.workplace.remote"),
    hybrid: t("applications.workplace.hybrid"),
    onsite: t("applications.workplace.onsite"),
  };
}

export function getEmploymentTypeLabels(
  t: Translator,
): Record<EmploymentType, string> {
  return {
    full_time: t("applications.employment.full_time"),
    part_time: t("applications.employment.part_time"),
    contract: t("applications.employment.contract"),
    internship: t("applications.employment.internship"),
    freelance: t("applications.employment.freelance"),
    temporary: t("applications.employment.temporary"),
  };
}
