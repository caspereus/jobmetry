import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { formatBlogDate } from "@/lib/blog-format";
import type { BlogPost } from "@/types/blog";
import {
  BLOG_CATEGORY_BADGE_STYLES,
  BLOG_CATEGORY_LABELS,
} from "@/types/blog";
import { cn } from "@/lib/utils";

type BlogFeaturedPostProps = {
  post: BlogPost;
  className?: string;
};

export function BlogFeaturedPost({ post, className }: BlogFeaturedPostProps) {
  return (
    <article
      itemScope
      itemType="https://schema.org/BlogPosting"
      className={cn("border-b border-border/60 pb-8 sm:pb-10", className)}
    >
      <div className="max-w-2xl space-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground">
          <span className="font-medium text-foreground">Terbaru</span>
          <span aria-hidden>·</span>
          <span
            itemProp="articleSection"
            className={cn(
              "rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
              BLOG_CATEGORY_BADGE_STYLES[post.category],
            )}
          >
            {BLOG_CATEGORY_LABELS[post.category]}
          </span>
          <span aria-hidden>·</span>
          <time itemProp="datePublished" dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt)}
          </time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden />
            {post.readingTimeMinutes} menit baca
          </span>
        </div>

        <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          <Link
            href={`/blog/${post.slug}`}
            itemProp="url"
            className="hover:underline"
          >
            <span itemProp="headline">{post.title}</span>
          </Link>
        </h2>

        <p
          itemProp="description"
          className="text-sm leading-relaxed text-pretty text-foreground sm:text-base"
        >
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
        >
          Baca artikel
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
