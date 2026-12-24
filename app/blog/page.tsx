import { InnerPage } from "@/components/InnerPage";
import { PostRow } from "@/components/PostRow";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Practical wisdom, unfiltered thoughts, and hot takes.";
export const metadata = pageMetadata({ title: "Blog", description, path: "/blog", image: "blog" });

export default function Blog() {
  return (
    <InnerPage>
      <h1 className="page-title">Blog</h1>
      <p className="mt-3 text-dusk">{description}</p>
      <ul className="mt-12">
        {getPosts().map((post) => (
          <PostRow key={post.slug} post={post} level="h2" />
        ))}
      </ul>
      <a href="/rss.xml" className="link mt-4 inline-block py-1">
        RSS feed
      </a>
    </InnerPage>
  );
}
