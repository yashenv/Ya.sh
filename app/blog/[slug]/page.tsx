import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/ArticlePage";
import { getPost, getPosts } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { pageMetadata, shorten } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.title,
    description: shorten(post.description),
    path: `/blog/${post.slug}`,
    image: `blog-${post.slug}`,
    article: { published: post.date },
  });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <ArticlePage
      section="/blog"
      heading={<h1 className="post-title">{post.title}</h1>}
      facts={
        <div className="meta">
          <p>
            <time dateTime={post.date}>{formatDay(post.date)}</time>
          </p>
          <p>{post.minutes} min read</p>
          <p className="mt-3">{post.tags.join(", ")}</p>
        </div>
      }
      body={post.body}
    />
  );
}
