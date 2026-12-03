import type { Metadata } from "next";

import { BlogPage } from "@/components/blog/blog-page";
import { getBlogPosts } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

const description =
  "Tips, panduan, dan insight untuk mengatur pencarian kerja, melacak lamaran, dan mendapatkan pekerjaan impianmu.";

const pageMetadata = createPageMetadata({
  title: "Blog",
  description,
  path: "/blog",
});

export const metadata: Metadata = {
  ...pageMetadata,
  alternates: {
    ...pageMetadata.alternates,
    types: {
      "application/rss+xml": "/blog/rss.xml",
      "application/feed+json": "/blog/feed.json",
    },
  },
};

export default function Page() {
  const posts = getBlogPosts();

  return <BlogPage posts={posts} />;
}
