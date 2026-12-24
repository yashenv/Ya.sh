"use client";

import { useEffect, useRef } from "react";

const NOISE = "01<>/\\#%&*+=";
const HOVER_LENGTH = 420;
const LOAD_LENGTH = 1000;

/** Text that unscrambles when its nearest `.lock` is pointed at, and with `onLoad` when the page opens too. */
export function Decode({ children: text, onLoad = false }: { children: string; onLoad?: boolean }) {
  const shown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = shown.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const run = (length: number) => {
      cancelAnimationFrame(frame);
      const began = performance.now();
      const step = (now: number) => {
        const settled = Math.floor(((now - began) / length) * text.length);
        element.textContent = [...text]
          .map((char, i) => (i < settled || char === " " ? char : NOISE[Math.floor(Math.random() * NOISE.length)]))
          .join("");
        if (settled < text.length) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const hover = () => run(HOVER_LENGTH);
    if (onLoad) run(LOAD_LENGTH);
    const lock = element.closest(".lock");
    lock?.addEventListener("pointerenter", hover);
    return () => {
      cancelAnimationFrame(frame);
      lock?.removeEventListener("pointerenter", hover);
      element.textContent = text;
    };
  }, [text, onLoad]);

  // The full text keeps the space, so nothing shifts while the letters change.
  return (
    <span className="relative inline-block max-w-full">
      <span className="opacity-0">{text}</span>
      <span ref={shown} aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {text}
      </span>
    </span>
  );
}
