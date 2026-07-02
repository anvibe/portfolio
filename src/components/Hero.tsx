"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.2,
      });
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 12,
        duration: 1,
        ease: "power2.out",
        delay: 0.9,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-14 pt-32 md:px-10 md:pb-20"
    >
      <div className="max-w-5xl">
        <p
          data-hero-fade
          className="mb-6 text-xs uppercase tracking-[0.3em] text-muted"
        >
          Independent designer & developer — Est. 2024
        </p>

        <h1 className="font-display text-[13vw] leading-[0.95] tracking-tight md:text-[6.4vw]">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              I build experiences
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block italic text-accent">
              that stay with you.
            </span>
          </span>
        </h1>

        <div
          data-hero-fade
          className="mt-10 flex max-w-md flex-col gap-6 text-sm text-muted md:mt-14 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xs leading-relaxed">
            I&apos;m Mike Sterling, a designer and developer crafting
            immersive websites, brand experiences and interactive stories for
            ambitious clients.
          </p>
          <a
            href="#work"
            data-cursor="Scroll"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground"
          >
            View work
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
