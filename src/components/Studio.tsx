export default function Studio() {
  return (
    <section
      id="about"
      className="border-t border-line px-6 py-24 md:px-10 md:py-36"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <h2 className="font-display text-4xl italic md:col-span-4 md:text-6xl">
          About
        </h2>
        <div className="space-y-6 md:col-span-7 md:col-start-6">
          <p className="font-display text-2xl italic leading-relaxed md:text-3xl">
            I&apos;m an independent designer and developer working at the
            edge of brand, motion and code.
          </p>
          <p className="max-w-xl leading-relaxed text-muted">
            I partner with a small number of clients each year — brands,
            founders and creative teams who care as much about craft as I
            do. Every project starts from the same question: what should
            this feel like to use, not just look like.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 pt-4 text-xs uppercase tracking-[0.2em] text-muted">
            <li>Strategy</li>
            <li>Art Direction</li>
            <li>Web Design</li>
            <li>Motion</li>
            <li>Development</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
