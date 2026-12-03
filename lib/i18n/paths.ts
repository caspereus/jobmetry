import {
  DEFAULT_LOCALE,
  EN_PATH_PREFIX,
  type Locale,
} from "@/lib/i18n/config";

const CV_LANDING_INTERNAL_PATH = "/buat-cv";
const PPH21_LANDING_INTERNAL_PATH = "/kalkulator-pph-21";

const SLUGS_BY_INTERNAL_PATH: Record<string, Record<Locale, string>> = {
  [CV_LANDING_INTERNAL_PATH]: {
    id: "/buat-cv",
    en: "/cv-builder",
  },
  [PPH21_LANDING_INTERNAL_PATH]: {
    id: "/kalkulator-pph-21",
    en: "/pph-21-calculator",
  },
};

const INTERNAL_PATH_BY_SLUG: Record<string, string> = {
  "/buat-cv": CV_LANDING_INTERNAL_PATH,
  "/cv-builder": CV_LANDING_INTERNAL_PATH,
  "/kalkulator-pph-21": PPH21_LANDING_INTERNAL_PATH,
  "/pph-21-calculator": PPH21_LANDING_INTERNAL_PATH,
};

const PUBLIC_LOCALE_PATHS = [
  "/",
  CV_LANDING_INTERNAL_PATH,
  PPH21_LANDING_INTERNAL_PATH,
  "/blog",
  "/login",
  "/register",
  "/privacy",
  "/terms",
] as const;

const ENGLISH_COOKIE_REDIRECT_PATHS = new Set<string>([
  "/",
  CV_LANDING_INTERNAL_PATH,
  PPH21_LANDING_INTERNAL_PATH,
]);

export type ResolvedLocalePath = {
  locale: Locale | null;
  internalPath: string;
  redirectTo: string | null;
  rewriteTo: string | null;
  hadPrefix: boolean;
};

function stripEnPrefix(pathname: string): { hadPrefix: boolean; rest: string } {
  if (pathname === EN_PATH_PREFIX) {
    return { hadPrefix: true, rest: "/" };
  }

  if (pathname.startsWith(`${EN_PATH_PREFIX}/`)) {
    return { hadPrefix: true, rest: pathname.slice(EN_PATH_PREFIX.length) };
  }

  return { hadPrefix: false, rest: pathname };
}

function toInternalPath(pathname: string): string {
  return INTERNAL_PATH_BY_SLUG[pathname] ?? pathname;
}

function localizedSlug(internalPath: string, locale: Locale): string {
  return SLUGS_BY_INTERNAL_PATH[internalPath]?.[locale] ?? internalPath;
}

export function isPublicLocalePath(pathname: string): boolean {
  return PUBLIC_LOCALE_PATHS.some(
    (path) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)),
  );
}

export function shouldRedirectEnglishCookie(pathname: string): boolean {
  return ENGLISH_COOKIE_REDIRECT_PATHS.has(pathname);
}

export function getPublicPath(internalPath: string, locale: Locale): string {
  const slug = localizedSlug(internalPath, locale);

  if (locale === DEFAULT_LOCALE) {
    return slug;
  }

  return slug === "/" ? EN_PATH_PREFIX : `${EN_PATH_PREFIX}${slug}`;
}

export function localizePathname(pathname: string, locale: Locale): string {
  const hashIndex = pathname.indexOf("#");
  const hash = hashIndex >= 0 ? pathname.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? pathname.slice(0, hashIndex) : pathname;
  const searchIndex = withoutHash.indexOf("?");
  const search = searchIndex >= 0 ? withoutHash.slice(searchIndex) : "";
  const cleanPath = (searchIndex >= 0 ? withoutHash.slice(0, searchIndex) : withoutHash) || "/";
  const { rest } = stripEnPrefix(cleanPath);

  return `${getPublicPath(toInternalPath(rest), locale)}${search}${hash}`;
}

function englishSlugAliasRedirect(pathname: string): ResolvedLocalePath | null {
  for (const [internalPath, slugs] of Object.entries(SLUGS_BY_INTERNAL_PATH)) {
    if (slugs.en === slugs.id) {
      continue;
    }

    if (pathname === slugs.en) {
      return {
        locale: "en",
        internalPath,
        redirectTo: getPublicPath(internalPath, "en"),
        rewriteTo: null,
        hadPrefix: false,
      };
    }

    if (pathname === `${EN_PATH_PREFIX}${slugs.id}`) {
      return {
        locale: "en",
        internalPath,
        redirectTo: getPublicPath(internalPath, "en"),
        rewriteTo: null,
        hadPrefix: true,
      };
    }
  }

  return null;
}

export function resolveLocalePath(pathname: string): ResolvedLocalePath {
  const aliasRedirect = englishSlugAliasRedirect(pathname);
  if (aliasRedirect) {
    return aliasRedirect;
  }

  const { hadPrefix, rest } = stripEnPrefix(pathname);
  const internalPath = toInternalPath(rest);
  const rewriteTo =
    hadPrefix || rest !== internalPath ? internalPath : null;

  if (hadPrefix) {
    return {
      locale: "en",
      internalPath,
      redirectTo: null,
      rewriteTo: rewriteTo === pathname ? null : rewriteTo,
      hadPrefix: true,
    };
  }

  if (isPublicLocalePath(internalPath)) {
    return {
      locale: DEFAULT_LOCALE,
      internalPath,
      redirectTo: null,
      rewriteTo: rest === internalPath ? null : internalPath,
      hadPrefix: false,
    };
  }

  return {
    locale: null,
    internalPath,
    redirectTo: null,
    rewriteTo: null,
    hadPrefix: false,
  };
}
