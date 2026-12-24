import { describe, expect, it } from "vitest";
import { getProjects } from "@/lib/content";
import { pixelWord } from "@/lib/pixel-font";

describe("pixelWord", () => {
  it("covers every project and section title", () => {
    for (const title of ["Work", "Projects", "Blog", ...getProjects().map((p) => p.title)]) {
      for (const word of title.split(" ")) expect(pixelWord(word), word).not.toBeNull();
    }
  });

  it("has well-formed letters", () => {
    const all = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.-";
    for (const char of all) {
      const { d, width } = pixelWord(char)!;
      expect(width, char).toBeGreaterThan(0);
      for (const [, x, y] of d.matchAll(/M(\d+)\.06 (\d+)\.06/g)) {
        expect(Number(x), char).toBeLessThan(width);
        expect(Number(y), char).toBeLessThan(9);
      }
    }
  });

  it("gives up on letters it doesn't have", () => {
    expect(pixelWord("naïve")).toBeNull();
  });
});
