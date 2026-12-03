import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import {
  isProtectedPath,
  resolvePostAuthRedirectPath,
} from "@/lib/auth-config";
import { LOCALE_COOKIE, LOCALE_HEADER, type Locale } from "@/lib/i18n/config";
import { getSupabaseEnv } from "@/lib/supabase-env";

const LOCALE_COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax" as const,
};

type SessionOptions = {
  locale?: Locale | null;
  rewriteTo?: string | null;
};

export async function updateSession(
  request: NextRequest,
  options: SessionOptions = {},
) {
  const originalPathname = request.nextUrl.pathname;
  const pathname = options.rewriteTo ?? originalPathname;
  const { url: supabaseUrl, key: supabaseKey } = getSupabaseEnv();
  const requestHeaders = new Headers(request.headers);

  if (options.locale) {
    requestHeaders.set(LOCALE_HEADER, options.locale);
  }

  const buildResponse = () => {
    const shouldRewrite =
      options.rewriteTo != null && options.rewriteTo !== originalPathname;

    const response = shouldRewrite
      ? NextResponse.rewrite(
          (() => {
            const url = request.nextUrl.clone();
            url.pathname = options.rewriteTo as string;
            return url;
          })(),
          { request: { headers: requestHeaders } },
        )
      : NextResponse.next({
          request: { headers: requestHeaders },
        });

    if (options.locale) {
      response.cookies.set(LOCALE_COOKIE, options.locale, LOCALE_COOKIE_OPTIONS);
    }

    return response;
  };

  if (!supabaseUrl || !supabaseKey) {
    console.error(
      "[proxy] Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your deployment environment.",
    );

    if (isProtectedPath(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    return buildResponse();
  }

  let supabaseResponse = buildResponse();

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        supabaseResponse = buildResponse();
        cookiesToSet.forEach(({ name, value, options: cookieOptions }) =>
          supabaseResponse.cookies.set(name, value, cookieOptions),
        );
      },
    },
  });

  try {
    const { data } = await supabase.auth.getClaims();
    const isAuthenticated = !!data?.claims;

    if (!isAuthenticated && isProtectedPath(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (isAuthenticated && (pathname === "/login" || pathname === "/register")) {
      const email =
        typeof data?.claims?.email === "string" ? data.claims.email : undefined;
      const url = request.nextUrl.clone();
      url.pathname = resolvePostAuthRedirectPath(
        email,
        request.nextUrl.searchParams.get("next"),
      );
      url.search = "";
      return NextResponse.redirect(url);
    }
  } catch (error) {
    console.error("[proxy] Session refresh failed:", error);

    if (isProtectedPath(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
