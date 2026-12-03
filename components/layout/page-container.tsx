import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageContainerSize = "default" | "full";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
  size?: PageContainerSize;
};

export function PageContainer({
  children,
  className,
  size = "default",
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "min-w-0 w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8",
        size === "default" && "mx-auto max-w-6xl",
        size === "full" && "max-w-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
