"use client";

import type { ReactNode } from "react";

import { AppLayoutClient } from "@/components/layout/app-layout-client";

type AppLayoutShellProps = {
  children: ReactNode;
  isAdmin?: boolean;
};

export function AppLayoutShell({ children, isAdmin = false }: AppLayoutShellProps) {
  return <AppLayoutClient isAdmin={isAdmin}>{children}</AppLayoutClient>;
}
