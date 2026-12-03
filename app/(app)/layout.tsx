import type { Metadata } from "next";

import { AppLayoutShell } from "@/components/layout/app-layout-shell";
import { userHasAdminRole } from "@/lib/auth/admin";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAdmin } = await userHasAdminRole();

  return <AppLayoutShell isAdmin={isAdmin}>{children}</AppLayoutShell>;
}
