import type { Metadata } from "next";
import { site } from "./site";

type Page = {
  /** Omit on the home page. */
  title?: string;
  description: string;
  path: string;
  /** File name of the preview image, without extension. See app/og. */
  image: string;
  article?: { published: string };
};

export function pageMetadata({ title, description, path, image, article }: Page): Metadata {
  const fullTitle = title ? `${title} • ${site.name}` : site.title;
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: title ?? site.title }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/rss.xml" } },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      images,
      ...(article ? { type: "article", publishedTime: article.published } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** Shortens long descriptions at a word, for search results and link previews. */
export function shorten(text: string, max = 155) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[\s,.;:]+$/, "")}…`;
}
