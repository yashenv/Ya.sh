import fs from "node:fs";
import path from "node:path";
import rehypeShiki from "@shikijs/rehype";
import type { Element, Root } from "hast";
import matter from "gray-matter";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import sharp from "sharp";
import { unified } from "unified";

type Entry = { slug: string; title: string; description: string; tags: string[]; date: string; body: string };
export type Post = Entry & { minutes: number };
export type Project = Entry & { featured: boolean; githubUrl?: string; liveUrl?: string };

function read<T extends Entry>(folder: string, extra: (data: Record<string, unknown>) => Omit<T, keyof Entry>): T[] {
  const dir = path.join(process.cwd(), "content", folder);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      if (!data.title || !data.description || !data.timestamp) {
        throw new Error(`content/${folder}/${file} needs a title, description and timestamp`);
      }
      if (!Array.isArray(data.tags)) throw new Error(`content/${folder}/${file} needs tags written like ["Go", "Docker"]`);
      return {
        slug: file.slice(0, -3),
        title: data.title,
        description: data.description,
        tags: data.tags,
        date: new Date(data.timestamp).toISOString(),
        body: content,
        ...extra(data),
      } as T;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const getPosts = () => read<Post>("blog", (d) => ({ minutes: Number(d.time) }));

export const getProjects = () =>
  read<Project>("projects", (d) => ({
    featured: d.featured === true,
    githubUrl: d.githubUrl as string | undefined,
    liveUrl: d.liveUrl as string | undefined,
  }));

// Looking the slug up in the list, instead of opening a file by name, keeps
// matching exact on file systems that ignore capitals.
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

/** Gives local images their size, so text doesn't jump as they load, and lets wide tables scroll. */
function rehypeMedia() {
  return async (tree: Root) => {
    const images: Element[] = [];
    const walk = (node: Root | Element) => {
      node.children.forEach((child, i) => {
        if (child.type !== "element") return;
        if (child.tagName === "img") images.push(child);
        walk(child);
        if (child.tagName === "table") {
          node.children[i] = {
            type: "element",
            tagName: "div",
            properties: { className: ["table-scroll"], tabIndex: 0 },
            children: [child],
          };
        }
      });
    };
    walk(tree);
    await Promise.all(
      images.map(async (img) => {
        const src = String(img.properties.src);
        if (!src.startsWith("/")) return;
        const { width, height } = await sharp(path.join(process.cwd(), "public", src)).metadata();
        Object.assign(img.properties, { width, height, loading: "lazy", decoding: "async" });
      }),
    );
  };
}

export async function renderMarkdown(markdown: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeMedia)
    .use(rehypeShiki, { theme: "github-dark-default", defaultLanguage: "text", fallbackLanguage: "text" })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

const ENTITIES: Record<string, string> = { "&#x26;": "&", "&#x3C;": "<", "&lt;": "<", "&gt;": ">", "&amp;": "&" };

/** Second-level headings of rendered Markdown, without tags or a leading emoji. */
export function contentsOf(html: string) {
  return [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/gs)].map(([, id, inner]) => ({
    id,
    text: inner
      .replace(/<[^>]+>/g, "")
      .replace(/&[#\w]+;/g, (entity) => ENTITIES[entity] ?? entity)
      .replace(/^[^\p{L}\p{N}]+/u, "")
      .trim(),
  }));
}
