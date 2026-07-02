const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-line bg-foreground px-6 py-16 text-background md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-background/60">
          Get in touch
        </p>
        <a
          href="mailto:hello@mikesterling.com"
          data-cursor="Say hello"
          className="font-display text-[11vw] italic leading-none md:text-8xl"
        >
          hello@mikesterling.com
        </a>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-10 text-xs uppercase tracking-[0.2em] text-background/60 md:grid-cols-4">
        <div>
          <p className="mb-3 text-background">Location</p>
          <p>Based remotely</p>
          <p>Working worldwide</p>
        </div>
        <div>
          <p className="mb-3 text-background">Social</p>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" data-cursor="View">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-2 md:text-right">
          <p>© {new Date().getFullYear()} Mike Sterling</p>
        </div>
      </div>
    </footer>
  );
}
