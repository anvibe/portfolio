import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main className="flex-1">
        <section className="px-6 pb-10 pt-32 md:px-10 md:pt-40">
          <Link
            href="/#work"
            data-cursor="Back"
            className="text-xs uppercase tracking-[0.2em] text-muted"
          >
            ← All work
          </Link>

          <div className="mt-8 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
            <h1 className="font-display text-5xl italic md:text-7xl">
              {project.title}
            </h1>
            <dl className="flex gap-10 text-xs uppercase tracking-[0.2em] text-muted">
              <div>
                <dt className="mb-1">Client</dt>
                <dd className="text-foreground">{project.client}</dd>
              </div>
              <div>
                <dt className="mb-1">Year</dt>
                <dd className="text-foreground">{project.year}</dd>
              </div>
              <div>
                <dt className="mb-1">Category</dt>
                <dd className="text-foreground">{project.category}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="px-6 md:px-10">
          <div
            className="aspect-[16/9] w-full"
            style={{ background: project.gradient }}
          />
        </section>

        <section className="grid grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12 md:px-10 md:py-24">
          <p className="font-display text-2xl italic leading-relaxed md:col-span-7 md:text-3xl">
            {project.description}
          </p>
          <div className="md:col-span-4 md:col-start-9">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">
              Role
            </p>
            <ul className="space-y-1">
              {project.role.map((role) => (
                <li key={role} className="text-sm">
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-2 md:px-10">
          <div
            className="aspect-[4/5] w-full"
            style={{ background: project.gradient }}
          />
          <div
            className="aspect-[4/5] w-full"
            style={{ background: project.gradient }}
          />
        </section>

        <section className="border-t border-line px-6 py-16 md:px-10 md:py-24">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Next project
          </p>
          <Link
            href={`/projects/${next.slug}`}
            data-cursor="View project"
            className="font-display text-5xl italic md:text-8xl"
          >
            {next.title}
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
