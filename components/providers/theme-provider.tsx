"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import { isProtectedPath } from "@/lib/auth-config";

export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  const pathname = usePathname();
  // Landing and public pages stay light. The signed-in app uses the stored preference.
  const forcedTheme = isProtectedPath(pathname) ? undefined : "light";

  // React 19 warns about <script> inside client components. Keep the default
  // executable script on SSR (FOUC prevention); on the client, mark it as
  // non-executable JSON so hydration does not re-trigger the warning.
  const scriptProps =
    typeof window === "undefined"
      ? undefined
      : ({ type: "application/json" } as const);

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      forcedTheme={forcedTheme}
      scriptProps={scriptProps}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
