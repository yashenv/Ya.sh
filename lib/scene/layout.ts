import { NAME_WIDTH, nameCells } from "./glyphs";

/** Where the visor's centre sits in the square portrait. */
const VISOR = { x: 0.5, y: 0.405 };

export type SceneInput = {
  width: number;
  height: number;
  /** Size of one pixel of the artwork, in CSS pixels. */
  cell: number;
  portrait: { x: number; y: number; size: number };
  name?: { x: number; y: number; width: number };
};

export type SceneLayout = {
  cols: number;
  rows: number;
  name: { col: number; row: number; k: number } | null;
  visor: { x: number; y: number };
  /** RGBA grid whose red channel marks the cells of the name. */
  mask: Uint8Array;
};

export function sceneLayout({ width, height, cell, portrait, name }: SceneInput): SceneLayout {
  const cols = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const mask = new Uint8Array(cols * rows * 4);
  let placed: SceneLayout["name"] = null;

  if (name) {
    const col = Math.max(0, Math.round(name.x / cell));
    const row = Math.max(0, Math.round(name.y / cell));
    const wanted = Math.round(name.width / cell / NAME_WIDTH);
    const k = Math.max(1, Math.min(wanted, Math.floor((cols - col) / NAME_WIDTH)));
    placed = { col, row, k };
    for (const [x, y] of nameCells(k)) {
      const cx = col + x;
      const cy = row + y;
      if (cx < cols && cy < rows) mask[(cy * cols + cx) * 4] = 255;
    }
  }

  return {
    cols,
    rows,
    name: placed,
    visor: { x: portrait.x + portrait.size * VISOR.x, y: portrait.y + portrait.size * VISOR.y },
    mask,
  };
}
