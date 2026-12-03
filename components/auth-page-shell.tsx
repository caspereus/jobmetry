 import type { ReactNode } from "react";

import { AuthPageDecoration } from "@/components/auth-page-decoration";
import { BrandLogo } from "@/components/brand-logo";

type AuthPageShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthPageShell({
  title,
  description,
  children,
  footer,
}: AuthPageShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-background">
      <AuthPageDecoration />
      <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex justify-center">
            <BrandLogo size="base" />
          </div>

          <section className="rounded-2xl border border-border/60 bg-card/90 p-6 shadow-sm backdrop-blur-sm sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>

            <div className="mt-8">{children}</div>

            {footer ? (
              <p className="mt-6 text-center text-sm text-muted-foreground">
                {footer}
              </p>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
