import { InnerPage } from "@/components/InnerPage";
import { PixelTitle } from "@/components/PixelTitle";
import { PostRow } from "@/components/PostRow";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Practical wisdom, unfiltered thoughts, and hot takes.";
export const metadata = pageMetadata({ title: "Blog", description, path: "/blog", image: "blog" });

export default function Blog() {
  return (
    <InnerPage section="/blog">
      <PixelTitle>Blog</PixelTitle>
      <p className="mt-6 text-soft">{description}</p>
      <ul className="quiet-list mt-16">
        {getPosts().map((post) => (
          <PostRow key={post.slug} post={post} level="h2" />
        ))}
      </ul>
      <a href="/rss.xml" className="link mt-7 inline-block py-1 text-[0.9063rem]">
        RSS feed
      </a>
    </InnerPage>
  );
}
