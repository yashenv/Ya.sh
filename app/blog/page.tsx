import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { PixelTitle } from "@/components/PixelTitle";
import { getPosts } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { pageMetadata, shorten } from "@/lib/metadata";

const description = "Practical wisdom, unfiltered thoughts, and hot takes.";
export const metadata = pageMetadata({ title: "Blog", description, path: "/blog", image: "blog" });

export default function Blog() {
  return (
    <InnerPage section="/blog">
      <PixelTitle>Blog</PixelTitle>
      <p className="mt-6 text-soft">{description}</p>
      <ul className="quiet-list mt-16">
        {getPosts().map((post) => (
          <li key={post.slug}>
            <p className="meta">
              <time dateTime={post.date}>{formatDay(post.date)}</time>
              <br className="max-md:hidden" />
              <span className="md:hidden">, </span>
              {post.minutes} min read
            </p>
            <div>
              <h2 className="quiet-title">
                <Link href={`/blog/${post.slug}`} className="hover:text-visor">
                  {post.title}
                </Link>
              </h2>
              <p className="quiet-text mt-1.5">{shorten(post.description, 165)}</p>
            </div>
          </li>
        ))}
      </ul>
      <a href="/rss.xml" className="link mt-7 inline-block py-1 text-[0.9063rem]">
        RSS feed
      </a>
    </InnerPage>
  );
}
