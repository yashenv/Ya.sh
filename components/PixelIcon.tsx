const ICONS: Record<string, string[]> = {
  // A fork
  bitedecide: ["001010100", "001010100", "001010100", "001111100", "000111000", "000010000", "000010000", "000010000", "000010000"],
  // Two cursors
  collabify: ["110000000", "111000000", "111100000", "111110000", "110100011", "000000111", "000001111", "000011111", "000001011"],
  // A database
  "0yamldb": ["011111110", "111111111", "011111110", "000000000", "111111111", "011111110", "000000000", "111111111", "011111110"],
  // A picture
  "2pixit": ["111111111", "100000001", "101100001", "101100001", "100000101", "100101111", "101111111", "111111111", "111111111"],
};

export function PixelIcon({ slug, className }: { slug: string; className?: string }) {
  const rows = ICONS[slug];
  if (!rows) return null;
  const d = rows.flatMap((row, y) => [...row].map((on, x) => (on === "1" ? `M${x + 0.1} ${y + 0.1}h.8v.8h-.8z` : ""))).join("");
  return (
    <svg viewBox="0 0 9 9" aria-hidden="true" fill="currentColor" className={className}>
      <path d={d} />
    </svg>
  );
}
