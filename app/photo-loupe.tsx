"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function PhotoLoupe({ children, src }: { children: ReactNode; src: string }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frame.current) return;
    const element = frame.current;

    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const listeners = new AbortController();
    const { signal } = listeners;
    let point: { x: number; y: number } | undefined;
    let animationFrame = 0;

    function hide() {
      point = undefined;
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      element.removeAttribute("data-loupe-active");
    }

    function position() {
      animationFrame = 0;
      if (!point) return;

      const { left, top, width, height } = element.getBoundingClientRect();
      const x = point.x - left;
      const y = point.y - top;
      if (!pointer.matches || x < 0 || y < 0 || x >= width || y >= height) {
        hide();
        return;
      }

      element.style.setProperty("--loupe-x", `${x}px`);
      element.style.setProperty("--loupe-y", `${y}px`);
      element.style.setProperty("--loupe-width", `${width}px`);
      element.style.setProperty("--loupe-height", `${height}px`);
      element.toggleAttribute("data-loupe-active", true);
    }

    function schedule() {
      // Coalesce pointer events into one layout read per browser frame.
      if (point && !animationFrame) animationFrame = window.requestAnimationFrame(position);
    }

    function track(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !pointer.matches) return;
      point = { x: event.clientX, y: event.clientY };
      schedule();
    }

    element.addEventListener("pointerenter", track, { signal });
    element.addEventListener("pointermove", track, { signal });
    element.addEventListener("pointerleave", hide, { signal });
    element.addEventListener("pointercancel", hide, { signal });
    window.addEventListener("scroll", schedule, { signal, passive: true });
    window.addEventListener("resize", schedule, { signal });
    window.addEventListener("blur", hide, { signal });
    pointer.addEventListener("change", hide, { signal });

    return () => {
      hide();
      listeners.abort();
    };
  }, []);

  return (
    <div className="loupe-frame" ref={frame}>
      {children}
      <div className="loupe" aria-hidden="true">
        <div className="loupe-window">
          <div className="loupe-print" style={{ backgroundImage: `url("${src}")` }} />
        </div>
      </div>
    </div>
  );
}
