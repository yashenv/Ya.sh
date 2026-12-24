import { LETTER_HEIGHT, pixelWord } from "@/lib/pixel-font";
import { TitleLight } from "./TitleLight";

/** A page title in pixel letters, lit red where the visor's light falls. */
export function PixelTitle({ children: title }: { children: string }) {
  const words = title.split(" ").map(pixelWord);
  if (words.some((word) => word === null)) return <h1 className="page-title">{title}</h1>;

  const layer = (className: string) => (
    <span className={`pixel-words ${className}`}>
      {words.map((word, i) => (
        <svg key={i} viewBox={`0 0 ${word!.width} ${LETTER_HEIGHT}`} style={{ "--units": word!.width } as React.CSSProperties}>
          <path d={word!.d} />
        </svg>
      ))}
    </span>
  );

  return (
    <h1>
      <span className="sr-only">{title}</span>
      <TitleLight>
        {layer("")}
        {layer("pixel-words-lit")}
      </TitleLight>
    </h1>
  );
}
