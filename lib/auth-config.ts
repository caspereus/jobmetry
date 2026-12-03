export const protectedPaths = [
  "/dashboard",
  "/applications",
  "/calendar",
  "/cv",
  "/prep",
  "/analytics",
  "/admin",
  "/settings",
] as const;

export function isProtectedPath(pathname: string) {
  return protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export function sanitizeRedirectPath(next: string | null, fallback = "/dashboard") {
  if (!next || !next.startsWith("/") || next.startsWith("//")) {
    return fallback;
  }

  return next;
}

export function resolvePostAuthRedirectPath(
  _email: string | null | undefined,
  next: string | null,
) {
  return sanitizeRedirectPath(next, "/dashboard");
}

const LOCAL_AUTH_HOST_PATTERN = /^(localhost|127\.0\.0\.1)$/i;

export function isLocalAuthOrigin(origin: string) {
  try {
    const { hostname } = new URL(origin);
    return LOCAL_AUTH_HOST_PATTERN.test(hostname);
  } catch {
    return false;
  }
}

export function getAuthLink(path: "/login" | "/register", next: string | null) {
  const params = new URLSearchParams();
  if (next) {
    params.set("next", next);
  }

  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

export function buildAuthCallbackUrl(
  origin: string,
  next: string | null = null,
) {
  const normalizedOrigin = origin.replace(/\/$/, "");
  const params = new URLSearchParams({
    next: next ?? "",
  });

  return `${normalizedOrigin}/auth/callback?${params.toString()}`;
}

export function getAuthRedirectOrigin(request: {
  nextUrl: { origin: string };
  headers: { get(name: string): string | null };
}) {
  const origin = request.nextUrl.origin.replace(/\/$/, "");

  if (isLocalAuthOrigin(origin) || process.env.NODE_ENV === "development") {
    return origin;
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  if (forwardedHost) {
    return `https://${forwardedHost}`;
  }

  return origin;
}
