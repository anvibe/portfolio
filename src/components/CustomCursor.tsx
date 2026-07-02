"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const ringPos = { x: 0, y: 0 };
    const quickX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const quickY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    const dotQuickX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dotQuickY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      ringPos.x = e.clientX;
      ringPos.y = e.clientY;
      quickX(e.clientX);
      quickY(e.clientY);
      dotQuickX(e.clientX);
      dotQuickY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (target) {
        const label = target.getAttribute("data-cursor") || "";
        if (labelRef.current) labelRef.current.textContent = label;
        gsap.to(ring, {
          scale: label ? 2.4 : 1.8,
          duration: 0.35,
          ease: "power3.out",
        });
        ring.classList.add("cursor-active");
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]");
      if (target) {
        gsap.to(ring, { scale: 1, duration: 0.35, ease: "power3.out" });
        ring.classList.remove("cursor-active");
        if (labelRef.current) labelRef.current.textContent = "";
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/40 transition-colors [&.cursor-active]:border-foreground/0 [&.cursor-active]:bg-foreground"
      >
        <div
          ref={labelRef}
          className="w-9 text-center text-[8px] uppercase leading-[1.2] tracking-wider text-background"
        />
      </div>
    </div>
  );
}
