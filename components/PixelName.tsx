import { NAME_HEIGHT, NAME_WIDTH, nameCells } from "@/lib/scene/glyphs";

const d = nameCells(1)
  .map(([x, y]) => `M${x + 0.04} ${y + 0.04}h.92v.92h-.92z`)
  .join("");

/** "Ya.sh" in the same pixel letters the scene uses. */
export function PixelName({ className, ...rest }: { className?: string; "data-scene-name"?: boolean }) {
  return (
    <svg viewBox={`0 0 ${NAME_WIDTH} ${NAME_HEIGHT}`} role="img" aria-label="Ya.sh" className={className} fill="currentColor" {...rest}>
      <path d={d} />
    </svg>
  );
}
