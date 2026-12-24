"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type Props = {
  mode: "hero" | "footer" | "off";
  children?: ReactNode;
};

/**
 * The visor portrait. Without JavaScript or WebGL, people see the still image
 * and the page's own text; the canvas fades in over them when it can run.
 * Mark the name with `data-scene-name` and text to keep clear with `data-scene-calm`.
 */
export function VisorScene({ mode, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const lit = mode !== "off";

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let current = new AbortController();

    const begin = async () => {
      current.abort();
      const { signal } = (current = new AbortController());
      const { createScene } = await import("@/lib/scene/scene");
      if (signal.aborted || !root.current || !portrait.current || !canvas.current) return;
      await createScene(canvas.current, {
        root: root.current,
        portrait: portrait.current,
        name: root.current.querySelector<HTMLElement>("[data-scene-name]"),
        calm: root.current.querySelector<HTMLElement>("[data-scene-calm]"),
        image: "/scene/avatar.jpg",
        lit,
        still: motion.matches,
        fine: mode === "footer",
        dissolve: mode !== "footer",
        signal,
        onReady: () => setLive(true),
        onLost: () => setLive(false),
      });
    };

    // Let the page itself finish first. Safari has no requestIdleCallback.
    const idle = "requestIdleCallback" in window;
    const wait = idle ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 200);
    motion.addEventListener("change", begin);

    return () => {
      if (idle) cancelIdleCallback(wait as number);
      else clearTimeout(wait);
      motion.removeEventListener("change", begin);
      current.abort();
    };
  }, [lit, mode]);

  return (
    <section ref={root} className={`scene scene-${mode === "footer" ? "footer" : "hero"}`} data-live={live || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={portrait}
        className="scene-portrait"
        src={lit ? "/scene/portrait.webp" : "/scene/portrait-off.webp"}
        width={900}
        height={900}
        alt=""
        loading={mode === "footer" ? "lazy" : "eager"}
        fetchPriority={mode === "footer" ? "auto" : "high"}
      />
      <canvas ref={canvas} className="scene-canvas" aria-hidden="true" />
      {mode === "footer" ? children : <div className="hero-frame">{children}</div>}
    </section>
  );
}
