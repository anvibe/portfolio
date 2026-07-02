"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={gridRef}
      className="relative z-40 px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mb-16 flex items-end justify-between md:mb-24">
        <h2 className="font-display text-4xl italic md:text-6xl">
          Selected work
        </h2>
        <span className="hidden text-xs uppercase tracking-[0.2em] text-muted md:block">
          {projects.length.toString().padStart(2, "0")} projects
        </span>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
