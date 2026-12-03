import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  /** When false (default), header is hidden on mobile — AppHeader shows the page title instead. */
  showOnMobile?: boolean;
  className?: string;
};

export function PageHeader({
  title,
  description,
  action,
  showOnMobile = false,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:justify-between sm:gap-4",
        description ? "sm:items-start" : "sm:items-center",
        !showOnMobile && "hidden lg:flex",
        showOnMobile && "lg:flex",
        className,
      )}
    >
      <div className="min-w-0 space-y-1.5">
        <h1
          className={cn(
            "font-semibold tracking-tight text-foreground",
            showOnMobile
              ? "text-xl sm:text-2xl lg:text-3xl"
              : "text-2xl sm:text-3xl",
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-sm leading-relaxed break-words text-muted-foreground sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="flex w-full shrink-0 flex-wrap items-center gap-2 sm:w-auto">
          {action}
        </div>
      ) : null}
    </header>
  );
}
