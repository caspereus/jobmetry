import type { ReactNode } from "react";

import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { cn } from "@/lib/utils";

type BlogShellProps = {
  children: ReactNode;
  className?: string;
};

export function BlogShell({ children, className }: BlogShellProps) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col overflow-x-clip">
      <LandingHeader />

      <main className={cn("flex flex-1 flex-col pt-20 sm:pt-24", className)}>
        {children}
      </main>

      <LandingFooter />
    </div>
  );
}
