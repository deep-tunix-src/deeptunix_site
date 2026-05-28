"use client";

import { useState } from "react";
import Image from "next/image";

const productTiles = [
  {
    title: "Cloud Platforms",
    label: "Infrastructure",
    text: "Resilient environments for apps, data, and automation.",
  },
  {
    title: "Product Engineering",
    label: "Software",
    text: "Fast, polished web systems built with modern delivery practices.",
  },
  {
    title: "Managed Operations",
    label: "Support",
    text: "Monitoring, security updates, and performance care after launch.",
  },
];

const featureRows = [
  {
    eyebrow: "Built around your workflow",
    title: "Design the digital system that fits every team.",
    text: "Start with one focused product, then connect dashboards, APIs, automation, and cloud services as your business grows.",
  },
  {
    eyebrow: "Simple to operate",
    title: "Launch clean. Scale without friction.",
    text: "We pair clear architecture with practical tooling, so your team can ship faster without inheriting avoidable complexity.",
  },
];

const benefits = [
  "Strategy-first discovery",
  "Accessible interface design",
  "Secure Node.js APIs",
  "Next.js performance tuning",
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#e5e7ea] text-[#001233]">
      <header className="sticky top-0 z-20 border-b border-[#001233]/10 bg-[#]/90 backdrop-blur">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
          aria-label="Main navigation"
        >
          <a href="#" aria-label="Deeptunix home">
            <Image
              src="/logo.png"
              alt="Deeptunix"
              width={90}
              height={50}
              priority
            />
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a className="hover:text-[#0466c8]" href="#work">
              Solutions
            </a>
            <a className="hover:text-[#0466c8]" href="#systems">
              Systems
            </a>
            <a className="hover:text-[#0466c8]" href="#why">
              Why us
            </a>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <a
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#001233]/10 transition"
              href="#"
              aria-label="Search"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </a>
            <a
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#001233]/10 transition"
              href="#"
              aria-label="Profile"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </a>
            <a
              className="rounded-full bg-[#001845] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0466c8]"
              href="mailto:hello@deeptunix.com"
            >
              Start project
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <a
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#001233]/10 transition"
              href="#"
              aria-label="Search"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </a>
            <a
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#001233]/10 transition"
              href="#"
              aria-label="Profile"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </a>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#001845] text-white transition hover:bg-[#0466c8]"
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          className={`border-t border-[#001233]/10 bg-[#e5e7ea] px-5 transition md:hidden ${
            mobileMenuOpen ? "block" : "hidden"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-1 py-4 text-center">
            <a
              className="rounded-md px-4 py-3 text-base font-semibold text-[#001233] transition hover:bg-white hover:text-[#0466c8]"
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
            >
              Solutions
            </a>
            <a
              className="rounded-md px-4 py-3 text-base font-semibold text-[#001233] transition hover:bg-white hover:text-[#0466c8]"
              href="#systems"
              onClick={() => setMobileMenuOpen(false)}
            >
              Systems
            </a>
            <a
              className="rounded-md px-4 py-3 text-base font-semibold text-[#001233] transition hover:bg-white hover:text-[#0466c8]"
              href="#why"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why us
            </a>
            <a
              className="mt-2 rounded-full bg-[#001845] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0466c8]"
              href="mailto:hello@deeptunix.com"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start project
            </a>
          </div>
        </div>
      </header>

      <section className="relative min-h-[82svh] overflow-hidden">
        <Image
          src="/images/home-hero.png"
          alt="A premium connected technology system in a modern interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(229,231,234,0.98)_0%,rgba(188,194,206,0.82)_36%,rgba(151,157,172,0.24)_72%,rgba(151,157,172,0)_100%)]" />
        <div className="relative mx-auto flex min-h-[82svh] max-w-7xl items-center px-5 py-16 lg:px-8">
          <div className="max-w-xl pt-8">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#0353a4]">
              Software that feels composed
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-[#001233] sm:text-6xl lg:text-7xl">
              Deeptunix builds calm, capable digital systems.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#33415c]">
              Premium web platforms, secure Node.js services, and cloud-ready
              operations for businesses that need technology to feel effortless.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#001845] px-7 text-sm font-semibold text-white transition hover:bg-[#0466c8]"
                href="mailto:hello@deeptunix.com"
              >
                Plan a build
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#001233]/20 bg-white/75 px-7 text-sm font-semibold text-[#001233] transition hover:border-[#0466c8] hover:text-[#0353a4]"
                href="#work"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="grid border-y border-[#001233]/10 bg-white md:grid-cols-3"
      >
        {productTiles.map((tile) => (
          <article
            key={tile.title}
            className="min-h-72 border-[#001233]/10 p-8 md:border-r md:last:border-r-0 lg:p-12"
          >
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0466c8]">
              {tile.label}
            </p>
            <h2 className="mt-24 text-3xl font-semibold tracking-normal">
              {tile.title}
            </h2>
            <p className="mt-4 max-w-sm text-base leading-7 text-[#5c677d]">
              {tile.text}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-[#e5e7ea] px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#0353a4]">
              Better by design
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
              One connected stack for product, data, and operations.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-[#33415c]">
            Inspired by premium product pages, this layout keeps the experience
            visual, direct, and easy to scan while presenting Deeptunix as a
            serious technology partner.
          </p>
        </div>
      </section>

      <section id="systems" className="bg-[#001233] text-white">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          {featureRows.map((item) => (
            <article
              key={item.title}
              className="border-white/10 px-5 py-16 first:border-b lg:border-r lg:px-12 lg:py-24 lg:first:border-b-0 lg:last:border-r-0"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#87c2fd]">
                {item.eyebrow}
              </p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
                {item.title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#d5d7dd]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#0353a4]">
                Start your system
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
                Pick the layer you need now. Add the rest when you are ready.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="border border-[#001233]/10 bg-[#e5e7ea] p-6"
                >
                  <span className="block h-2 w-2 rounded-full bg-[#0466c8]" />
                  <p className="mt-10 text-xl font-semibold">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      

      <footer className="bg-[#979dac] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <p className="text-lg font-semibold tracking-[0.18em]">DEEPTUNIX</p>
              <p className="mt-2 text-sm text-white/60">
                Digital products, APIs, and cloud systems for modern businesses.
              </p>
              {/* Social Media */}
              <div className="mt-6 flex gap-4">
                <a href="#" aria-label="Facebook" className="text-[#001233] hover:text-[#0466c8] transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="#" aria-label="X" className="text-[#001233] hover:text-[#0466c8] transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.744L5.07 21.75H1.76l7.73-8.835L1.39 2.25h6.63l4.784 6.332 5.64-6.332zM16.576 19.415h1.832L6.281 4.75H4.33l12.246 14.665z" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="text-[#001233] hover:text-[#0466c8] transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                  </svg>
                </a>
                <a href="#" aria-label="YouTube" className="text-[#001233] hover:text-[#0466c8] transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">Company</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href="#" className="hover:text-[#0466c8] transition">About Us</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#0466c8] transition">Services</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#0466c8] transition">Blog</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#0466c8] transition">Careers</a>
                </li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">Services</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href="#work" className="hover:text-[#0466c8] transition">Cloud Platforms</a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#0466c8] transition">Product Engineering</a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#0466c8] transition">Managed Operations</a>
                </li>
                <li>
                  <a href="#systems" className="hover:text-[#0466c8] transition">Consulting</a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href="mailto:hello@deeptunix.com" className="hover:text-[#0466c8] transition">hello@deeptunix.com</a>
                </li>
                <li>
                  <a href="tel:+1234567890" className="hover:text-[#0466c8] transition">+1 (234) 567-890</a>
                </li>
                <li className="text-white/60">
                  123 Tech Street<br />
                  San Francisco, CA 94103<br />
                  United States
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-lg font-semibold">Stay updated</h3>
                <p className="mt-2 text-sm text-white/60">
                  Get the latest news and updates about our products and services.
                </p>
              </div>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder-white/50 transition focus:bg-white/20 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#0466c8] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0353a4]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-white/60">
            <p>&copy; 2026 Deeptunix. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#0466c8] transition">Privacy Policy</a>
              <a href="#" className="hover:text-[#0466c8] transition">Terms of Service</a>
              <a href="#" className="hover:text-[#0466c8] transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
