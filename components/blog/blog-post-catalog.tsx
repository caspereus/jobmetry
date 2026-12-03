"use client";

import { useMemo, useState } from "react";

import { BlogCategoryFilterTabs } from "@/components/blog/blog-category-filter-tabs";
import { BlogFeaturedPost } from "@/components/blog/blog-featured-post";
import { BlogPostCard } from "@/components/blog/blog-post-card";
import type { BlogPost } from "@/types/blog";
import type { BlogCategoryFilter } from "@/types/blog";

type BlogPostCatalogProps = {
  posts: BlogPost[];
};

export function BlogPostCatalog({ posts }: BlogPostCatalogProps) {
  const [category, setCategory] = useState<BlogCategoryFilter>("all");

  const filteredPosts = useMemo(() => {
    if (category === "all") return posts;
    return posts.filter((post) => post.category === category);
  }, [posts, category]);

  const featuredPost = category === "all" ? filteredPosts[0] : null;
  const listPosts =
    category === "all" ? filteredPosts.slice(1) : filteredPosts;

  return (
    <section className="flex-1 border-b border-border/40">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <BlogCategoryFilterTabs
          value={category}
          onChange={setCategory}
          className="mb-8"
        />

        {filteredPosts.length === 0 ? (
          <p className="text-sm text-foreground">
            Belum ada artikel di kategori ini.
          </p>
        ) : (
          <div className="space-y-8">
            {featuredPost ? <BlogFeaturedPost post={featuredPost} /> : null}

            {listPosts.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {listPosts.map((post) => (
                  <li key={post.slug}>
                    <BlogPostCard post={post} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
