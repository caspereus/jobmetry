"use client";

import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { usePagePrimaryAction } from "@/components/layout/app-page-view";

type AppLayoutClientProps = {
  children: ReactNode;
  isAdmin?: boolean;
};

export function AppLayoutClient({
  children,
  isAdmin = false,
}: AppLayoutClientProps) {
  const primaryAction = usePagePrimaryAction();

  return (
    <AppShell headerAction={primaryAction} isAdmin={isAdmin}>
      {children}
    </AppShell>
  );
}
