import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDay } from "@/lib/dates";

export function PostRow({ post }: { post: Post }) {
  return (
    <li className="row">
      <p className="text-dusk">
        <time dateTime={post.date}>{formatDay(post.date)}</time>, {post.minutes} min read
      </p>
      <h3 className="row-title">
        <Link href={`/blog/${post.slug}`} className="hover:text-visor">
          {post.title}
        </Link>
      </h3>
    </li>
  );
}
