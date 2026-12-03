import type { ReactNode } from "react";

type BlogPostContentProps = {
  children: ReactNode;
};

export function BlogPostContent({ children }: BlogPostContentProps) {
  return (
    <div className="prose-blog space-y-5 text-base leading-relaxed text-foreground">
      {children}
    </div>
  );
}
