import { buildBlogJsonFeed } from "@/lib/blog-feed";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildBlogJsonFeed(), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
