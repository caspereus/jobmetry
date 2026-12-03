import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  ChartLine,
  FileText,
  FolderKanban,
  Gauge,
  Home,
  NotebookPen,
  Settings,
} from "lucide-react";

import type { Translator } from "@/lib/i18n";

export type AppRoute =
  | "/dashboard"
  | "/applications"
  | "/calendar"
  | "/cv"
  | "/prep"
  | "/analytics"
  | "/admin"
  | "/settings";

export type NavItem = {
  href: AppRoute;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
  description: string;
};

export type PageMeta = {
  title: string;
  description: string;
  primaryAction: {
    label: string;
    ariaLabel: string;
  };
  emptyState: {
    title: string;
    description: string;
  };
};

type MobileNavPlacement = "tab" | "more";

const NAV_CONFIG = [
  {
    href: "/dashboard" as const,
    icon: Home,
    mobile: "tab" as const satisfies MobileNavPlacement,
    labelKey: "nav.dashboard.label",
    shortLabelKey: "nav.dashboard.shortLabel",
    descriptionKey: "nav.dashboard.description",
  },
  {
    href: "/applications" as const,
    icon: FolderKanban,
    mobile: "tab" as const satisfies MobileNavPlacement,
    labelKey: "nav.applications.label",
    shortLabelKey: "nav.applications.shortLabel",
    descriptionKey: "nav.applications.description",
  },
  {
    href: "/calendar" as const,
    icon: CalendarClock,
    mobile: "tab" as const satisfies MobileNavPlacement,
    labelKey: "nav.calendar.label",
    shortLabelKey: "nav.calendar.shortLabel",
    descriptionKey: "nav.calendar.description",
  },
  {
    href: "/cv" as const,
    icon: FileText,
    mobile: "more" as const satisfies MobileNavPlacement,
    labelKey: "nav.cv.label",
    shortLabelKey: "nav.cv.shortLabel",
    descriptionKey: "nav.cv.description",
  },
  {
    href: "/prep" as const,
    icon: NotebookPen,
    mobile: "more" as const satisfies MobileNavPlacement,
    labelKey: "nav.prep.label",
    shortLabelKey: "nav.prep.shortLabel",
    descriptionKey: "nav.prep.description",
  },
  {
    href: "/analytics" as const,
    icon: ChartLine,
    mobile: "more" as const satisfies MobileNavPlacement,
    labelKey: "nav.analytics.label",
    shortLabelKey: "nav.analytics.shortLabel",
    descriptionKey: "nav.analytics.description",
  },
] as const;

const SETTINGS_NAV_CONFIG = {
  href: "/settings" as const,
  icon: Settings,
  labelKey: "nav.settings.label",
  shortLabelKey: "nav.settings.shortLabel",
  descriptionKey: "nav.settings.description",
};

const ADMIN_NAV_CONFIG = {
  href: "/admin" as const,
  icon: Gauge,
  labelKey: "nav.admin.label",
  shortLabelKey: "nav.admin.shortLabel",
  descriptionKey: "nav.admin.description",
};

const PAGE_CONFIG: Record<
  AppRoute,
  {
    titleKey: string;
    descriptionKey: string;
    primaryActionKey: string;
    primaryActionAriaKey: string;
    emptyTitleKey: string;
    emptyDescriptionKey: string;
  }
> = {
  "/dashboard": {
    titleKey: "pages.dashboard.title",
    descriptionKey: "pages.dashboard.description",
    primaryActionKey: "pages.dashboard.primaryAction",
    primaryActionAriaKey: "pages.dashboard.primaryActionAria",
    emptyTitleKey: "pages.dashboard.emptyTitle",
    emptyDescriptionKey: "pages.dashboard.emptyDescription",
  },
  "/applications": {
    titleKey: "pages.applications.title",
    descriptionKey: "pages.applications.description",
    primaryActionKey: "pages.applications.primaryAction",
    primaryActionAriaKey: "pages.applications.primaryActionAria",
    emptyTitleKey: "pages.applications.emptyTitle",
    emptyDescriptionKey: "pages.applications.emptyDescription",
  },
  "/calendar": {
    titleKey: "pages.calendar.title",
    descriptionKey: "pages.calendar.description",
    primaryActionKey: "pages.calendar.primaryAction",
    primaryActionAriaKey: "pages.calendar.primaryActionAria",
    emptyTitleKey: "pages.calendar.emptyTitle",
    emptyDescriptionKey: "pages.calendar.emptyDescription",
  },
  "/cv": {
    titleKey: "pages.cv.title",
    descriptionKey: "pages.cv.description",
    primaryActionKey: "pages.cv.primaryAction",
    primaryActionAriaKey: "pages.cv.primaryActionAria",
    emptyTitleKey: "pages.cv.emptyTitle",
    emptyDescriptionKey: "pages.cv.emptyDescription",
  },
  "/prep": {
    titleKey: "pages.prep.title",
    descriptionKey: "pages.prep.description",
    primaryActionKey: "pages.prep.primaryAction",
    primaryActionAriaKey: "pages.prep.primaryActionAria",
    emptyTitleKey: "pages.prep.emptyTitle",
    emptyDescriptionKey: "pages.prep.emptyDescription",
  },
  "/analytics": {
    titleKey: "pages.analytics.title",
    descriptionKey: "pages.analytics.description",
    primaryActionKey: "pages.analytics.primaryAction",
    primaryActionAriaKey: "pages.analytics.primaryActionAria",
    emptyTitleKey: "pages.analytics.emptyTitle",
    emptyDescriptionKey: "pages.analytics.emptyDescription",
  },
  "/settings": {
    titleKey: "pages.settings.title",
    descriptionKey: "pages.settings.description",
    primaryActionKey: "pages.settings.primaryAction",
    primaryActionAriaKey: "pages.settings.primaryActionAria",
    emptyTitleKey: "pages.settings.emptyTitle",
    emptyDescriptionKey: "pages.settings.emptyDescription",
  },
  "/admin": {
    titleKey: "pages.admin.title",
    descriptionKey: "pages.admin.description",
    primaryActionKey: "pages.admin.primaryAction",
    primaryActionAriaKey: "pages.admin.primaryActionAria",
    emptyTitleKey: "pages.admin.emptyTitle",
    emptyDescriptionKey: "pages.admin.emptyDescription",
  },
};

function buildNavItem(
  t: Translator,
  config: {
    href: AppRoute;
    icon: LucideIcon;
    labelKey: string;
    shortLabelKey: string;
    descriptionKey: string;
  },
): NavItem {
  return {
    href: config.href,
    icon: config.icon,
    label: t(config.labelKey),
    shortLabel: t(config.shortLabelKey),
    description: t(config.descriptionKey),
  };
}

export function getNavItems(t: Translator): NavItem[] {
  return NAV_CONFIG.map((config) => buildNavItem(t, config));
}

export function getPrimaryNavItems(t: Translator): NavItem[] {
  return NAV_CONFIG.filter((config) => config.mobile === "tab").map((config) =>
    buildNavItem(t, config),
  );
}

export function getMoreNavItems(t: Translator): NavItem[] {
  return NAV_CONFIG.filter((config) => config.mobile === "more").map((config) =>
    buildNavItem(t, config),
  );
}

export function getSettingsNavItem(t: Translator): NavItem {
  return buildNavItem(t, SETTINGS_NAV_CONFIG);
}

export function getAdminNavItem(t: Translator): NavItem {
  return buildNavItem(t, ADMIN_NAV_CONFIG);
}

export function getPageMetaForRoute(t: Translator, route: AppRoute): PageMeta {
  const config = PAGE_CONFIG[route];

  return {
    title: t(config.titleKey),
    description: t(config.descriptionKey),
    primaryAction: {
      label: t(config.primaryActionKey),
      ariaLabel: t(config.primaryActionAriaKey),
    },
    emptyState: {
      title: t(config.emptyTitleKey),
      description: t(config.emptyDescriptionKey),
    },
  };
}

export function isNavActive(pathname: string, href: string) {
  if (href === "/settings") {
    return pathname === "/settings" || pathname.startsWith("/settings/");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getPageTitle(pathname: string, t: Translator): string {
  if (/\/applications\/[^/]+\/interviews\/[^/]+\/prep\/?$/.test(pathname)) {
    return t("interviewPrep.title");
  }

  const match = [
    ...getNavItems(t),
    getAdminNavItem(t),
    getSettingsNavItem(t),
  ].find((item) => isNavActive(pathname, item.href));
  return match?.label ?? t("common.appName");
}

export function getPageMeta(pathname: string, t: Translator): PageMeta {
  const route = [
    ...getNavItems(t),
    getAdminNavItem(t),
    getSettingsNavItem(t),
  ].find((item) => isNavActive(pathname, item.href))?.href;
  return route ? getPageMetaForRoute(t, route) : getPageMetaForRoute(t, "/dashboard");
}

export function getPrimaryActionHref(pathname: string): string | null {
  if (isNavActive(pathname, "/dashboard") || isNavActive(pathname, "/applications")) {
    return "/applications/new";
  }

  if (isNavActive(pathname, "/calendar")) {
    return "/applications";
  }

  return null;
}
