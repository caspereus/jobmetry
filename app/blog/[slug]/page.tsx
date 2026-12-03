import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostPage } from "@/components/blog/blog-post-page";
import {
  compileBlogPost,
  getBlogPostBySlug,
  getBlogSlugs,
  getRelatedBlogPosts,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

type BlogPostRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return createPageMetadata({
      title: "Artikel tidak ditemukan",
      description: "Artikel yang kamu cari tidak ditemukan.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function Page({ params }: BlogPostRouteProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await compileBlogPost(slug);
  const relatedPosts = getRelatedBlogPosts(slug);

  return (
    <BlogPostPage
      post={post}
      content={content}
      relatedPosts={relatedPosts}
    />
  );
}
