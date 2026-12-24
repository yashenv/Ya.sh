import { expect, it } from "vitest";
import { buildRss } from "@/lib/rss";

it("escapes text and uses the site address", () => {
  const xml = buildRss([
    { slug: "a", title: "Go & <Rust>", description: "x < y", tags: [], minutes: 1, date: "2025-10-15T09:00:00.000Z", body: "" },
  ]);
  expect(xml).toContain("<title>Go &amp; &lt;Rust&gt;</title>");
  expect(xml).toContain("<description>x &lt; y</description>");
  expect(xml).toContain("<link>https://www.yash.wtf/blog/a</link>");
  expect(xml).toContain("<pubDate>Wed, 15 Oct 2025 09:00:00 GMT</pubDate>");
});
