"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** Moves the red light on a title towards the cursor. It rests at the title's end otherwise. */
export function TitleLight({ children }: { children: ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = root.current;
        if (!element) return;
        const box = element.getBoundingClientRect();
        element.style.setProperty("--light-x", `${event.clientX - box.left}px`);
        element.style.setProperty("--light-y", `${event.clientY - box.top}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={root} className="title-light" aria-hidden="true">
      {children}
    </span>
  );
}
