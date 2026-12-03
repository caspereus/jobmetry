import { type NextRequest, NextResponse } from "next/server";

import { isProtectedPath } from "@/lib/auth-config";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import {
  getPublicPath,
  resolveLocalePath,
  shouldRedirectEnglishCookie,
} from "@/lib/i18n/paths";
import { updateSession } from "@/utils/supabase/middleware";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const resolved = resolveLocalePath(pathname);

  if (resolved.redirectTo && resolved.redirectTo !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = resolved.redirectTo;
    const response = NextResponse.redirect(url, 308);

    if (resolved.locale) {
      response.cookies.set(LOCALE_COOKIE, resolved.locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }

    return response;
  }

  if (resolved.hadPrefix && isProtectedPath(resolved.internalPath)) {
    const url = request.nextUrl.clone();
    url.pathname = resolved.internalPath;
    const response = NextResponse.redirect(url);

    if (resolved.locale) {
      response.cookies.set(LOCALE_COOKIE, resolved.locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }

    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  if (
    !resolved.hadPrefix &&
    cookieLocale === "en" &&
    shouldRedirectEnglishCookie(pathname)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = getPublicPath(resolved.internalPath, "en");
    return NextResponse.redirect(url);
  }

  return updateSession(request, {
    locale: resolved.locale,
    rewriteTo: resolved.rewriteTo,
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
