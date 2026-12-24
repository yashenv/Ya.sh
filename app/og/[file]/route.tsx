import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getPosts, getProjects } from "@/lib/content";
import { NAME_HEIGHT, NAME_WIDTH, nameCells } from "@/lib/scene/glyphs";

export const dynamicParams = false;

const titles = () =>
  new Map([
    ["home.png", "Curious developer / hacker. Life at extremes."],
    ["blog.png", "Blog"],
    ["projects.png", "Projects"],
    ["experience.png", "Work"],
    ...getPosts().map((p) => [`blog-${p.slug}.png`, p.title] as const),
    ...getProjects().map((p) => [`projects-${p.slug}.png`, p.title] as const),
  ]);

export const generateStaticParams = () => [...titles().keys()].map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const title = titles().get((await params).file);
  if (!title) return new Response("Not found", { status: 404 });

  const [portrait, font] = await Promise.all([
    fs.readFile(path.join(process.cwd(), "public/scene/portrait.png"), "base64"),
    fs.readFile(path.join(process.cwd(), "node_modules/@fontsource/familjen-grotesk/files/familjen-grotesk-latin-500-normal.woff")),
  ]);
  const cells = nameCells(1).map(([x, y]) => `M${x + 0.04} ${y + 0.04}h.92v.92h-.92z`).join("");
  const name = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${NAME_WIDTH} ${NAME_HEIGHT}" width="300" height="84" fill="#dce8ff"><path d="${cells}"/></svg>`;

  const image = new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#090722", color: "#dce8ff", fontFamily: "Familjen" }}>
      <img src={`data:image/png;base64,${portrait}`} width={620} height={620} style={{ position: "absolute", right: -20, bottom: 0 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 660, padding: "64px 0 64px 64px" }}>
        <img src={`data:image/svg+xml;base64,${Buffer.from(name).toString("base64")}`} width={300} height={84} />
        <div style={{ display: "flex", fontSize: title.length > 60 ? 46 : 60, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{title}</div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Familjen", data: font, weight: 500 }] },
  );
  // Some chat apps skip large preview images, and the pixel art needs few colours.
  const png = await sharp(await image.arrayBuffer()).png({ palette: true, colours: 64, dither: 0 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
