import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og-image";
import { getBlogPostBySlug, getBlogSlugs } from "@/lib/blog";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Jobmetry Blog";

type BlogOgImageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: BlogOgImageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return createOgImage({
      label: "Blog",
      title: "Artikel tidak ditemukan",
    });
  }

  return createOgImage({
    label: "Blog",
    title: post.title,
    description: post.excerpt,
  });
}
