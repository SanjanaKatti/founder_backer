"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#ecosystem", label: "Ecosystem" },
  { href: "/#fit-check", label: "Fit Check" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  function hrefFor(link: string) {
    if (link.startsWith("/#") && !isHome) return link.replace("/", "");
    return link;
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-semibold tracking-tight text-white">
            Founder Backer
          </span>
          <span className="text-xs tracking-widest text-gold uppercase">
            Eagle10 Ventures
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={hrefFor(link.href)}
              className="text-sm text-white/70 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/pitch"
            className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-navy transition-colors hover:bg-gold-light"
          >
            Pitch Us
          </Link>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-navy px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={hrefFor(link.href)}
                className="text-sm text-white/70 hover:text-gold"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/pitch"
              className="inline-block rounded-full bg-gold px-5 py-2 text-center text-sm font-medium text-navy"
              onClick={() => setMenuOpen(false)}
            >
              Pitch Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
