import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { shorten } from "@/lib/metadata";

export function PostRow({ post, level: Heading }: { post: Post; level: "h2" | "h3" }) {
  return (
    <li>
      <p className="meta">
        <time dateTime={post.date}>{formatDay(post.date)}</time>
        <br className="max-md:hidden" />
        <span className="md:hidden">, </span>
        {post.minutes} min read
      </p>
      <div>
        <Heading className="quiet-title">
          <Link href={`/blog/${post.slug}`} className="hover:text-visor">
            {post.title}
          </Link>
        </Heading>
        <p className="quiet-text mt-1.5">{shorten(post.description, 165)}</p>
      </div>
    </li>
  );
}
