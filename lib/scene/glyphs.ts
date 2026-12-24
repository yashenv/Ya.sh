const GLYPHS: Record<string, string[]> = {
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
  ".": ["00", "00", "00", "00", "00", "11", "11"],
  s: ["0000", "0000", "0111", "1000", "0110", "0001", "1110"],
  h: ["10000", "10000", "10110", "11001", "10001", "10001", "10001"],
};

export const NAME_WIDTH = 25;
export const NAME_HEIGHT = 7;

/** Grid cells lit by "Ya.sh" when each unit of a letter is `k` cells wide. */
export function nameCells(k: number): [x: number, y: number][] {
  const cells: [number, number][] = [];
  let left = 0;
  for (const char of "Ya.sh") {
    const rows = GLYPHS[char];
    rows.forEach((row, y) =>
      [...row].forEach((unit, x) => {
        if (unit === "0") return;
        for (let dy = 0; dy < k; dy++) {
          for (let dx = 0; dx < k; dx++) cells.push([(left + x) * k + dx, y * k + dy]);
        }
      }),
    );
    left += rows[0].length + 1;
  }
  return cells;
}
