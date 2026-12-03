import { getBlogPostPlainText, getBlogPosts } from "@/lib/blog";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { BLOG_CATEGORY_LABELS } from "@/types/blog";

const blogTitle = `Blog ${siteConfig.name}`;
const blogDescription =
  "Tips, panduan, dan insight untuk membantu kamu mengatur dan memenangkan pencarian kerja.";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildBlogRssXml(): string {
  const posts = getBlogPosts();
  const latestPost = posts[0];

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.slug}`);
      const category = BLOG_CATEGORY_LABELS[post.category];
      const contentText = getBlogPostPlainText(post.slug) ?? post.excerpt;

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        `      <content:encoded>${escapeXml(contentText)}</content:encoded>`,
        `      <category>${escapeXml(category)}</category>`,
        `      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    "  <channel>",
    `    <title>${escapeXml(blogTitle)}</title>`,
    `    <link>${escapeXml(absoluteUrl("/blog"))}</link>`,
    `    <description>${escapeXml(blogDescription)}</description>`,
    `    <language>${siteConfig.language}</language>`,
    `    <lastBuildDate>${new Date(
      latestPost?.publishedAt ?? new Date(),
    ).toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(
      absoluteUrl("/blog/rss.xml"),
    )}" rel="self" type="application/rss+xml" />`,
    `    <generator>${escapeXml(siteConfig.name)}</generator>`,
    `    <ttl>60</ttl>`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

export function buildBlogJsonFeed() {
  const posts = getBlogPosts();

  return {
    version: "https://jsonfeed.org/version/1.1",
    title: blogTitle,
    home_page_url: absoluteUrl("/blog"),
    feed_url: absoluteUrl("/blog/feed.json"),
    description: blogDescription,
    language: siteConfig.language,
    authors: [
      {
        name: siteConfig.author.name,
        url: siteConfig.author.url,
      },
    ],
    items: posts.map((post) => {
      const url = absoluteUrl(`/blog/${post.slug}`);
      const contentText = getBlogPostPlainText(post.slug) ?? post.excerpt;

      return {
        id: url,
        url,
        title: post.title,
        summary: post.excerpt,
        content_text: contentText,
        date_published: new Date(post.publishedAt).toISOString(),
        tags: [BLOG_CATEGORY_LABELS[post.category]],
        _jobmetry_headings: post.headings.map((heading) => ({
          id: heading.id,
          title: heading.text,
          level: heading.depth,
        })),
      };
    }),
  };
}
