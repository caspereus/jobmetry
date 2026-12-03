import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";

import { formatBlogDate } from "@/lib/blog-format";
import type { BlogPost } from "@/types/blog";
import {
  BLOG_CATEGORY_BADGE_STYLES,
  BLOG_CATEGORY_LABELS,
} from "@/types/blog";
import { cn } from "@/lib/utils";

type BlogPostCardProps = {
  post: BlogPost;
  className?: string;
  compact?: boolean;
};

export function BlogPostCard({
  post,
  className,
  compact = false,
}: BlogPostCardProps) {
  return (
    <article
      itemScope
      itemType="https://schema.org/BlogPosting"
      className="h-full"
    >
      <Link
        href={`/blog/${post.slug}`}
        itemProp="url"
        className={cn(
          "group block h-full rounded-lg border border-border/60 p-4 transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-5",
          compact && "p-3 sm:p-4",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-foreground">
              <span
                itemProp="articleSection"
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
                  BLOG_CATEGORY_BADGE_STYLES[post.category],
                )}
              >
                {BLOG_CATEGORY_LABELS[post.category]}
              </span>
              {!compact ? (
                <>
                  <span aria-hidden>·</span>
                  <time itemProp="datePublished" dateTime={post.publishedAt}>
                    {formatBlogDate(post.publishedAt)}
                  </time>
                </>
              ) : null}
            </div>

            <p
              itemProp="headline"
              className={cn(
                "font-serif font-semibold leading-snug text-foreground",
                compact ? "text-sm" : "text-base sm:text-lg",
              )}
            >
              {post.title}
            </p>

            {!compact ? (
              <>
                <p
                  itemProp="description"
                  className="line-clamp-3 text-sm leading-relaxed text-pretty text-foreground"
                >
                  {post.excerpt}
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-foreground">
                  <Clock className="size-3.5" aria-hidden />
                  {post.readingTimeMinutes} menit baca
                </p>
              </>
            ) : null}
          </div>

          <ChevronRight
            className="size-4 shrink-0 text-foreground/80 sm:opacity-60 group-hover:opacity-100"
            aria-hidden
          />
        </div>
      </Link>
    </article>
  );
}
