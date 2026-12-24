import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDay } from "@/lib/dates";

export function PostRow({ post, level: Heading }: { post: Post; level: "h2" | "h3" }) {
  return (
    <li className="row">
      <p className="text-dusk">
        <time dateTime={post.date}>{formatDay(post.date)}</time>, {post.minutes} min read
      </p>
      <Heading className="row-title">
        <Link href={`/blog/${post.slug}`} className="hover:text-visor">
          {post.title}
        </Link>
      </Heading>
    </li>
  );
}
