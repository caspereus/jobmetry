export type BlogCategory = "tips" | "panduan" | "berita";

export type BlogPostFrontmatter = {
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
};

export type BlogPostHeading = {
  id: string;
  text: string;
  depth: 2 | 3;
};

export type BlogPost = BlogPostFrontmatter & {
  slug: string;
  readingTimeMinutes: number;
  headings: BlogPostHeading[];
};

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  tips: "Tips",
  panduan: "Panduan",
  berita: "Berita",
};

export type BlogCategoryFilter = "all" | BlogCategory;

export const BLOG_CATEGORY_FILTER_OPTIONS: {
  value: BlogCategoryFilter;
  label: string;
}[] = [
  { value: "all", label: "Semua" },
  { value: "panduan", label: "Panduan" },
  { value: "tips", label: "Tips" },
  { value: "berita", label: "Berita" },
];

export const BLOG_CATEGORY_BADGE_STYLES: Record<BlogCategory, string> = {
  tips: "bg-accent/10 text-accent",
  panduan:
    "bg-khaki-100 text-khaki-900 dark:bg-khaki-950/60 dark:text-khaki-300",
  berita: "bg-muted text-muted-foreground",
};
