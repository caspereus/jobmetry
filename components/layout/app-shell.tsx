"use client";

import * as React from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { ContentPanel } from "@/components/layout/content-panel";
import { MobileBottomNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";

type AppShellProps = {
  children: ReactNode;
  headerAction?: ReactNode;
  isAdmin?: boolean;
};

function isCvEditorPath(pathname: string) {
  return /^\/cv\/[^/]+$/.test(pathname);
}

export function AppShell({
  children,
  headerAction,
  isAdmin = false,
}: AppShellProps) {
  const pathname = usePathname();
  const cvEditor = isCvEditorPath(pathname);
  const mainRef = React.useRef<HTMLElement>(null);
  const [headerRef, headerHeight] = useElementHeight<HTMLElement>();
  const [bottomNavRef, bottomNavHeight] = useElementHeight<HTMLElement>();

  const chromeStyle = React.useMemo(
    () =>
      ({
        "--app-mobile-header-height": `${headerHeight}px`,
        "--app-mobile-bottom-nav-height": `${bottomNavHeight}px`,
      }) as React.CSSProperties,
    [bottomNavHeight, headerHeight],
  );

  return (
    <div data-app-shell className="flex h-svh overflow-hidden bg-shell-bg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
        >
          Skip to main content
        </a>

        <AppSidebar isAdmin={isAdmin} />

        <div
          className="flex min-w-0 flex-1 flex-col overflow-hidden p-2 sm:p-3 lg:p-4"
          style={chromeStyle}
        >
          <AppHeader ref={headerRef} action={headerAction} />
          <main
            ref={mainRef}
            id="main-content"
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden pb-[calc(5rem+env(safe-area-inset-bottom,0px))] lg:pb-0"
          >
            <ContentPanel className={cn(cvEditor && "bg-[#f0f0f0]")}>
              <div
                className={cn(
                  "mx-auto flex h-full w-full min-w-0 flex-col overflow-y-auto overflow-x-clip",
                  cvEditor ? "max-w-none" : "max-w-[1400px]",
                )}
              >
                {children}
              </div>
            </ContentPanel>
          </main>
          <MobileBottomNav ref={bottomNavRef} isAdmin={isAdmin} />
        </div>
    </div>
  );
}

function useElementHeight<T extends HTMLElement>() {
  const ref = React.useRef<T | null>(null);
  const [height, setHeight] = React.useState(0);

  React.useLayoutEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const updateHeight = () => {
      setHeight(element.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const setRef = React.useCallback((node: T | null) => {
    ref.current = node;
  }, []);

  return [setRef, height] as const;
}
