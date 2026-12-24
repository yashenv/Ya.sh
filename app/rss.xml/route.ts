import { getPosts } from "@/lib/content";
import { buildRss } from "@/lib/rss";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildRss(getPosts()), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
