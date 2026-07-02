"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between px-6 py-6 text-[color:#14130f] md:px-10 md:py-8">
        <Link
          href="/"
          data-cursor="Home"
          className="font-display text-sm uppercase tracking-[0.2em]"
          onClick={() => setOpen(false)}
        >
          Mike Sterling
        </Link>

        <nav className="hidden items-center gap-10 text-xs uppercase tracking-[0.2em] md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} data-cursor="View">
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          data-cursor={open ? "Close" : "Menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`fixed inset-0 flex flex-col items-start justify-center gap-6 bg-[#14130f] px-8 text-[#f4f2ee] transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="font-display text-4xl italic"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
