import { describe, expect, it } from "vitest";
import { contentsOf, getPost, getPosts, getProject, getProjects, renderMarkdown } from "@/lib/content";
import { roles } from "@/lib/experience";

describe("content", () => {
  it("lists posts newest first", () => {
    expect(getPosts().map((p) => p.slug)).toEqual(["openFGA", "servicesLinux", "pointerGo"]);
  });

  it("keeps every project and features four", () => {
    expect(getProjects()).toHaveLength(8);
    expect(getProjects().filter((p) => p.featured).map((p) => p.slug)).toEqual([
      "bitedecide",
      "collabify",
      "0yamldb",
      "2pixit",
    ]);
  });

  it("matches slugs exactly, including capitals", () => {
    expect(getPost("openFGA")?.title).toMatch(/openFGA/);
    expect(getPost("openfga")).toBeUndefined();
    expect(getPost("../projects/collabify")).toBeUndefined();
    expect(getProject("yamaDB")).toBeUndefined();
  });

  it("hosts every post image locally, with a size", async () => {
    for (const post of getPosts()) {
      expect(post.body).not.toMatch(/!\[[^\]]*\]\(https?:/);
      const html = await renderMarkdown(post.body);
      for (const tag of html.match(/<img[^>]*>/g) ?? []) {
        expect(tag).toMatch(/src="\/images\/blog\//);
        expect(tag).toMatch(/width="\d+" height="\d+"/);
      }
    }
  });

  it("reads tags as clean lists however they were written", () => {
    for (const { slug, tags } of [...getPosts(), ...getProjects()]) {
      expect(Array.isArray(tags), slug).toBe(true);
      expect(tags.length, slug).toBeGreaterThan(0);
      for (const tag of tags) expect(tag, slug).toMatch(/^[^,[\]"\s][^,[\]"]*$/);
    }
  });

  it("highlights code and wraps tables", async () => {
    expect(await renderMarkdown("```go\nfunc main() {}\n```")).toMatch(/class="shiki/);
    expect(await renderMarkdown("```\nplain\n```")).toContain("plain");
    expect(await renderMarkdown("|a|b|\n|-|-|\n|1|2|")).toContain('class="table-scroll"');
  });
});

describe("contentsOf", () => {
  it("lists second-level headings as plain text", async () => {
    const html = await renderMarkdown("## 📦 The `Details` & more\n\n### Skipped\n\n## Next");
    expect(contentsOf(html)).toEqual([
      { id: "-the-details--more", text: "The Details & more" },
      { id: "next", text: "Next" },
    ]);
  });
});

describe("roles", () => {
  it("runs newest first with the typo fixed", () => {
    expect(roles.map((r) => r.company)).toEqual(["Aftershoot", "Auraverse.club", "Nikosta.in"]);
    expect(JSON.stringify(roles)).not.toContain("GanAI");
    expect(roles.every((r) => r.points.every((p) => p && !p.startsWith("•")))).toBe(true);
  });
});
