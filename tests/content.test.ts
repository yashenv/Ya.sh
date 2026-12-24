import { describe, expect, it } from "vitest";
import { getPost, getPosts, getProject, getProjects, renderMarkdown } from "@/lib/content";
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

  it("highlights code and wraps tables", async () => {
    expect(await renderMarkdown("```go\nfunc main() {}\n```")).toMatch(/class="shiki/);
    expect(await renderMarkdown("```\nplain\n```")).toContain("plain");
    expect(await renderMarkdown("|a|b|\n|-|-|\n|1|2|")).toContain('class="table-scroll"');
  });
});

describe("roles", () => {
  it("runs newest first with the typo fixed", () => {
    expect(roles.map((r) => r.company)).toEqual(["Aftershoot", "Auraverse.club", "Nikosta.in"]);
    expect(JSON.stringify(roles)).not.toContain("GanAI");
    expect(roles.every((r) => r.points.every((p) => p && !p.startsWith("•")))).toBe(true);
  });
});
