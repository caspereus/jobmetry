import Link from "next/link";

import { BlogPostCatalog } from "@/components/blog/blog-post-catalog";
import { BlogShell } from "@/components/blog/blog-shell";
import { Button } from "@/components/ui/button";
import { marketingPageIntroClass } from "@/lib/landing-layout";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

type BlogPageProps = {
  posts: BlogPost[];
};

export function BlogPage({ posts }: BlogPageProps) {
  return (
    <BlogShell>
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm text-foreground/80"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Beranda
            </Link>
            <span aria-hidden>/</span>
            <span className="text-foreground">Blog</span>
          </nav>

          <header className="mt-6 max-w-2xl">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Blog
            </h1>
            <p className={cn(marketingPageIntroClass, "mt-3")}>
              Tips, panduan, dan insight untuk mengatur pencarian kerja,
              melacak lamaran, dan mendapatkan pekerjaan impianmu.
            </p>
          </header>
        </div>
      </section>

      {posts.length > 0 ? (
        <BlogPostCatalog posts={posts} />
      ) : (
        <section className="flex-1 border-b border-border/40">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
            <p className="text-sm text-foreground">
              Belum ada artikel. Kembali lagi nanti.
            </p>
          </div>
        </section>
      )}

      <section className="border-b border-border/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="max-w-lg">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground">
              Siap menerapkannya?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pretty text-foreground">
              Lacak setiap lamaran, wawancara, dan tindak lanjut di satu tempat
              dengan Jobmetry.
            </p>
          </div>
          <Button render={<Link href="/register">Mulai gratis</Link>} />
        </div>
      </section>
    </BlogShell>
  );
}
