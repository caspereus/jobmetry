import type { Metadata } from "next";
import Link from "next/link";

import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sign-in failed",
  description: "Something went wrong while signing you in. Please try again.",
  path: "/auth/auth-code-error",
  noIndex: true,
});

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-serif text-2xl font-semibold tracking-tight">
        Sign-in failed
      </h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        Something went wrong while signing you in. Please try again.
      </p>
      <Link
        href="/login"
        className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
      >
        Back to sign in
      </Link>
    </div>
  );
}
