import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  CalendarDays,
  LayoutDashboard,
} from "lucide-react";

export type LandingFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const landingFeatures: LandingFeature[] = [
  {
    icon: LayoutDashboard,
    title: "Dashboard at a glance",
    description:
      "Sign in and instantly see active apps, interviews this week, and overdue reminders.",
  },
  {
    icon: Briefcase,
    title: "Application pipeline",
    description:
      "From wishlist to offer. Any field, any role — board or table.",
  },
  {
    icon: CalendarDays,
    title: "Interview calendar",
    description:
      "Schedule interviews, set reminders, and stop forgetting calls.",
  },
  {
    icon: BarChart3,
    title: "Search analytics",
    description:
      "Response rates and weekly activity. Readable in one look.",
  },
];
