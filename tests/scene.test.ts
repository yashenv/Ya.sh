import { describe, expect, it } from "vitest";
import { NAME_HEIGHT, NAME_WIDTH, nameCells } from "@/lib/scene/glyphs";
import { sceneLayout } from "@/lib/scene/layout";

const portrait = { x: 700, y: 40, size: 800 };

describe("nameCells", () => {
  it("is 25 by 7 units", () => {
    const cells = nameCells(1);
    expect([NAME_WIDTH, NAME_HEIGHT]).toEqual([25, 7]);
    expect(Math.min(...cells.map((c) => c[0]))).toBe(0);
    expect(Math.max(...cells.map((c) => c[0]))).toBe(24);
    expect(Math.max(...cells.map((c) => c[1]))).toBe(6);
  });

  it("fills k by k cells per unit", () => {
    expect(nameCells(3)).toHaveLength(nameCells(1).length * 9);
  });
});

describe("sceneLayout", () => {
  it("snaps the name to the grid near its element", () => {
    const l = sceneLayout({ width: 1440, height: 860, cell: 6, portrait, name: { x: 86, y: 206, width: 480 } });
    expect(l.name).toEqual({ col: 14, row: 34, k: 3 });
    expect([l.cols, l.rows]).toEqual([241, 145]);
    const lit = l.mask.filter((_, i) => i % 4 === 0 && l.mask[i] === 255).length;
    expect(lit).toBe(nameCells(3).length);
  });

  it("shrinks a name that would leave the canvas", () => {
    const l = sceneLayout({ width: 300, height: 600, cell: 4, portrait, name: { x: 24, y: 90, width: 900 } });
    expect(l.name!.col + NAME_WIDTH * l.name!.k).toBeLessThanOrEqual(l.cols);
  });

  it("puts the light at the visor, and allows no name", () => {
    const l = sceneLayout({ width: 1440, height: 860, cell: 6, portrait });
    expect(l.name).toBeNull();
    expect(l.visor).toEqual({ x: 1100, y: 364 });
  });
});
