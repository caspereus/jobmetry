import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContentPanelProps = {
  children: ReactNode;
  className?: string;
};

export function ContentPanel({ children, className }: ContentPanelProps) {
  return (
    <div
      className={cn(
        "min-h-0 min-w-0 w-full flex-1 overflow-hidden rounded-2xl bg-content-panel shadow-sm lg:rounded-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
