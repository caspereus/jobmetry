import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import GithubSlugger from "github-slugger";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

import { blogMdxComponents } from "@/components/blog/blog-mdx-components";
import type {
  BlogCategory,
  BlogPost,
  BlogPostFrontmatter,
  BlogPostHeading,
} from "@/types/blog";

const BLOG_CONTENT_DIR = join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 200;

function parseFrontmatter(raw: string): {
  frontmatter: BlogPostFrontmatter;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error("Invalid MDX frontmatter");
  }

  const [, frontmatterBlock, body] = match;
  const frontmatter: Record<string, string> = {};

  for (const line of frontmatterBlock.split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line
      .slice(separator + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    frontmatter[key] = value;
  }

  return {
    frontmatter: {
      title: frontmatter.title ?? "",
      excerpt: frontmatter.excerpt ?? "",
      category: (frontmatter.category ?? "panduan") as BlogCategory,
      publishedAt: frontmatter.publishedAt ?? "",
    },
    body,
  };
}

function estimateReadingTimeMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function cleanHeadingText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
}

function extractPostHeadings(body: string): BlogPostHeading[] {
  const slugger = new GithubSlugger();
  const headings: BlogPostHeading[] = [];
  const headingPattern = /^(#{2,3})\s+(.+)$/gm;
  let match: RegExpExecArray | null;

  while ((match = headingPattern.exec(body)) !== null) {
    const marker = match[1];
    const text = cleanHeadingText(match[2]);

    if (!text) continue;

    headings.push({
      id: slugger.slug(text),
      text,
      depth: marker.length as 2 | 3,
    });
  }

  return headings;
}

function markdownToPlainText(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_~]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx$/, "");
}

function readBlogFile(slug: string): string {
  return readFileSync(join(BLOG_CONTENT_DIR, `${slug}.mdx`), "utf8");
}

function buildPostMeta(slug: string, raw: string): BlogPost {
  const { frontmatter, body } = parseFrontmatter(raw);

  return {
    slug,
    title: frontmatter.title,
    excerpt: frontmatter.excerpt,
    category: frontmatter.category,
    publishedAt: frontmatter.publishedAt,
    readingTimeMinutes: estimateReadingTimeMinutes(body),
    headings: extractPostHeadings(body),
  };
}

export function getBlogPosts(): BlogPost[] {
  const filenames = readdirSync(BLOG_CONTENT_DIR).filter((name) =>
    name.endsWith(".mdx"),
  );

  return filenames
    .map((filename) => {
      const slug = slugFromFilename(filename);
      const raw = readBlogFile(slug);
      return buildPostMeta(slug, raw);
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  try {
    const raw = readBlogFile(slug);
    return buildPostMeta(slug, raw);
  } catch {
    return undefined;
  }
}

export async function compileBlogPost(slug: string) {
  const raw = readFileSync(join(BLOG_CONTENT_DIR, `${slug}.mdx`), "utf8");

  const { content } = await compileMDX({
    source: raw,
    components: blogMdxComponents,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  return content;
}

export { formatBlogDate } from "@/lib/blog-format";

export function getBlogPostPlainText(slug: string): string | undefined {
  try {
    const raw = readBlogFile(slug);
    const { body } = parseFrontmatter(raw);
    return markdownToPlainText(body);
  } catch {
    return undefined;
  }
}

export function getBlogSlugs(): string[] {
  return readdirSync(BLOG_CONTENT_DIR)
    .filter((name) => name.endsWith(".mdx"))
    .map(slugFromFilename);
}

export function getRelatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return [];

  const others = getBlogPosts().filter((post) => post.slug !== slug);
  const sameCategory = others.filter(
    (post) => post.category === current.category,
  );
  const differentCategory = others.filter(
    (post) => post.category !== current.category,
  );

  return [...sameCategory, ...differentCategory].slice(0, limit);
}
