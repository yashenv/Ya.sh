import { notFound } from "next/navigation";
import { InnerPage } from "@/components/InnerPage";
import { getPost, getPosts, renderMarkdown } from "@/lib/content";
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
    <InnerPage>
      <article>
        <h1 className="page-title max-w-[22em]">{post.title}</h1>
        <p className="mt-4 text-dusk">
          <time dateTime={post.date}>{formatDay(post.date)}</time>, {post.minutes} min read
        </p>
        <div className="prose mt-12 text-[1.0625rem]" dangerouslySetInnerHTML={{ __html: await renderMarkdown(post.body) }} />
      </article>
    </InnerPage>
  );
}
