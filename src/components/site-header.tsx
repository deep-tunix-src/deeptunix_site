"use client";

import { useState } from "react";

const navItems = [
  { label: "Solutions", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Why us", href: "#why" },
];

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[#001233]/10 bg-[#e5e7ea]/90 backdrop-blur">
      <nav
        className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 py-3 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="hidden justify-self-start text-sm font-medium md:block">
          <a className="hover:text-[#0466c8]" href={navItems[0].href}>
            {navItems[0].label}
          </a>
        </div>

        <div className="hidden text-sm font-medium md:block">
          <a className="hover:text-[#0466c8]" href={navItems[1].href}>
            {navItems[1].label}
          </a>
        </div>

        <div className="hidden justify-self-end text-sm font-medium md:block">
          <a className="hover:text-[#0466c8]" href={navItems[2].href}>
            {navItems[2].label}
          </a>
        </div>

        <div className="col-start-3 justify-self-end md:hidden">
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#001845] text-white transition hover:bg-[#0466c8] focus:outline-none focus:ring-2 focus:ring-[#0466c8]"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`border-t border-[#001233]/10 bg-[#e5e7ea] px-5 transition md:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-1 py-4 text-center">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="rounded-md px-2 py-3 text-base font-semibold text-[#001233] transition hover:bg-white hover:text-[#0466c8]"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-[#001845] px-5 text-sm font-semibold text-white transition hover:bg-[#0466c8]"
            href="mailto:hello@deeptunix.com"
            onClick={() => setMenuOpen(false)}
          >
            Start project
          </a>
        </div>
      </div>
    </header>
  );
}
