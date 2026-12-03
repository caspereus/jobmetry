import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import type { ReactNode } from "react";

import { BlogPostCard } from "@/components/blog/blog-post-card";
import { BlogPostContent } from "@/components/blog/blog-post-content";
import { BlogShell } from "@/components/blog/blog-shell";
import { Button } from "@/components/ui/button";
import { formatBlogDate } from "@/lib/blog";
import type { BlogPost } from "@/types/blog";
import {
  BLOG_CATEGORY_BADGE_STYLES,
  BLOG_CATEGORY_LABELS,
} from "@/types/blog";
import { cn } from "@/lib/utils";

type BlogPostPageProps = {
  post: BlogPost;
  content: ReactNode;
  relatedPosts: BlogPost[];
};

export function BlogPostPage({
  post,
  content,
  relatedPosts,
}: BlogPostPageProps) {
  const outlineHeadings = post.headings
    .filter((heading) => heading.depth === 2)
    .slice(0, 12);

  return (
    <BlogShell>
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
          <div className="max-w-[42rem]">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-sm text-foreground/80"
            >
              <Link href="/" className="transition-colors hover:text-foreground">
                Beranda
              </Link>
              <span aria-hidden>/</span>
              <Link
                href="/blog"
                className="transition-colors hover:text-foreground"
              >
                Blog
              </Link>
            </nav>

            <header className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <span
                  className={cn(
                    "inline-flex w-fit rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide",
                    BLOG_CATEGORY_BADGE_STYLES[post.category],
                  )}
                >
                  {BLOG_CATEGORY_LABELS[post.category]}
                </span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground">
                  <time dateTime={post.publishedAt}>
                    {formatBlogDate(post.publishedAt)}
                  </time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden />
                    {post.readingTimeMinutes} menit baca
                  </span>
                </span>
              </div>

              <h1
                itemProp="headline"
                className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {post.title}
              </h1>

              <p
                itemProp="description"
                className="text-base leading-relaxed text-pretty text-foreground"
              >
                {post.excerpt}
              </p>

              <Link
                href="/blog"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-accent"
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                Kembali ke blog
              </Link>
            </header>
          </div>
        </div>
      </section>

      <section className="flex-1 border-b border-border/40">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10 lg:py-12">
          <div className="lg:grid lg:grid-cols-[minmax(0,42rem)_17.5rem] lg:gap-12 xl:grid-cols-[minmax(0,42rem)_19rem] xl:gap-16">
            <article
              itemScope
              itemType="https://schema.org/BlogPosting"
              className="min-w-0 lg:max-w-[42rem]"
            >
              <meta itemProp="headline" content={post.title} />
              <meta itemProp="description" content={post.excerpt} />
              <meta itemProp="datePublished" content={post.publishedAt} />
              <meta itemProp="dateModified" content={post.publishedAt} />

              {outlineHeadings.length > 0 ? (
                <nav
                  aria-labelledby="blog-article-outline"
                  className="mb-8 rounded-lg border border-border/60 bg-muted/20 p-4"
                >
                  <p
                    id="blog-article-outline"
                    className="text-sm font-semibold text-foreground"
                  >
                    Di artikel ini
                  </p>
                  <ol className="mt-3 space-y-2 text-sm text-foreground">
                    {outlineHeadings.map((heading) => (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          className="hover:text-foreground hover:underline"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}

              <BlogPostContent>{content}</BlogPostContent>

              <div className="mt-10 border-t border-border/60 pt-8">
                <p className="text-sm font-semibold text-foreground">
                  Terapkan dalam praktik
                </p>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-foreground">
                  Mulai lacak lamaran, wawancara, dan tindak lanjutmu dengan
                  Jobmetry. Gratis untuk memulai.
                </p>
                <Button
                  className="mt-4"
                  render={<Link href="/register">Buat akun gratis</Link>}
                />
              </div>

              {relatedPosts.length > 0 ? (
                <section className="mt-10 lg:hidden">
                  <h2 className="font-serif text-lg font-semibold tracking-tight text-foreground">
                    Artikel terkait
                  </h2>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {relatedPosts.map((item) => (
                      <li key={item.slug}>
                        <BlogPostCard post={item} compact />
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </article>

            {relatedPosts.length > 0 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-24 space-y-6">
                  <section>
                    <h2 className="text-sm font-semibold text-foreground">
                      Artikel terkait
                    </h2>
                    <ul className="mt-3 space-y-3">
                      {relatedPosts.map((item) => (
                        <li key={item.slug}>
                          <BlogPostCard post={item} compact />
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </section>
    </BlogShell>
  );
}
