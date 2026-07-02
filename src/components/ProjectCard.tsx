import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="View project"
      data-project-card
      className={`group relative block ${
        index % 3 === 0 ? "md:col-span-7" : "md:col-span-5"
      }`}
    >
      <div
        className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/11]"
        style={{ background: project.gradient }}
      >
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
        <div
          data-project-image
          className="absolute inset-0 scale-105 transition-transform duration-700 ease-out group-hover:scale-100"
          style={{ background: project.gradient }}
        />
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl italic md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
            {project.category}
          </p>
        </div>
        <span className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-muted">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
