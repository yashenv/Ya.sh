import { LETTER_HEIGHT, pixelWord } from "@/lib/pixel-font";
import { TitleLight } from "./TitleLight";

/** A page title in pixel letters, lit red where the visor's light falls. */
export function PixelTitle({ children: title, id, as: Heading = "h1" }: { children: string; id?: string; as?: "h1" | "h2" }) {
  const words = title.split(" ").map(pixelWord);
  if (words.some((word) => word === null)) {
    return (
      <Heading id={id} className="page-title">
        {title}
      </Heading>
    );
  }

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
    <Heading id={id} className={Heading === "h2" ? "small-pixels" : undefined}>
      <span className="sr-only">{title}</span>
      <TitleLight>
        {layer("")}
        {layer("pixel-words-lit")}
      </TitleLight>
    </Heading>
  );
}
