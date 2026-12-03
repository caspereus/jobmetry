import type { MDXComponents } from "mdx/types";
import Link from "next/link";

import { cn } from "@/lib/utils";

const bodyText = "text-base leading-[1.75] text-foreground";
const headingBase =
  "font-serif font-semibold tracking-tight text-foreground scroll-mt-24";

export const blogMdxComponents: MDXComponents = {
  h2: ({ className, ...props }) => (
    <h2
      className={cn(headingBase, "pt-6 text-xl sm:text-2xl", className)}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn(headingBase, "pt-4 text-lg sm:text-xl", className)}
      {...props}
    />
  ),
  h4: ({ className, ...props }) => (
    <h4
      className={cn(headingBase, "pt-3 text-base sm:text-lg", className)}
      {...props}
    />
  ),
  p: ({ className, ...props }) => (
    <p className={cn(bodyText, className)} {...props} />
  ),
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "list-disc space-y-2 pl-5 text-foreground marker:text-foreground/50",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        "list-decimal space-y-2 pl-5 text-foreground marker:text-foreground/50",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li className={cn("leading-[1.75]", className)} {...props} />
  ),
  strong: ({ className, ...props }) => (
    <strong
      className={cn("font-semibold text-foreground", className)}
      {...props}
    />
  ),
  a: ({ className, href, ...props }) => {
    const isExternal = href?.startsWith("http");

    if (isExternal) {
      return (
        <a
          href={href}
          className={cn(
            "font-medium text-accent underline-offset-4 hover:underline",
            className,
          )}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        />
      );
    }

    return (
      <Link
        href={href ?? "#"}
        className={cn(
          "font-medium text-accent underline-offset-4 hover:underline",
          className,
        )}
        {...props}
      />
    );
  },
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "border-l-4 border-accent/40 bg-muted/30 py-3 pl-4 pr-3 text-foreground italic",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }) => (
    <hr className={cn("my-8 border-border/60", className)} {...props} />
  ),
  table: ({ className, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-border/60">
      <table
        className={cn("w-full min-w-[480px] text-sm", className)}
        {...props}
      />
    </div>
  ),
  thead: ({ className, ...props }) => (
    <thead className={cn("bg-muted/50", className)} {...props} />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        "border-b border-border/60 px-4 py-2.5 text-left font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn(
        "border-b border-border/60 px-4 py-2.5 text-foreground",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }) => (
    <code
      className={cn(
        "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground",
        className,
      )}
      {...props}
    />
  ),
};
