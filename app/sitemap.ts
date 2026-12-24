import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/experience", "/projects", "/blog"].map((path) => ({ url: site.url + path })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
    ...getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}
