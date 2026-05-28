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
  return (
    <main className="min-h-screen bg-[#e5e7ea] text-[#001233]">
      

      <header className="sticky top-0 z-20 border-b border-[#001233]/10 bg-[#e5e7ea]/90 backdrop-blur">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
          aria-label="Main navigation"
        >
          <a className="text-xl font-semibold tracking-[0.18em]" href="#">
            Deeptunix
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
          <a
            className="rounded-full bg-[#001845] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0466c8]"
            href="mailto:hello@deeptunix.com"
          >
            Start project
          </a>
        </nav>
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

      <section className="border-y border-[#001233]/10 bg-[#c3e0fe] px-5 py-12 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-4xl font-semibold">Next.js</p>
            <p className="mt-2 text-sm font-medium text-[#33415c]">
              High-performance web apps
            </p>
          </div>
          <div>
            <p className="text-4xl font-semibold">Node.js</p>
            <p className="mt-2 text-sm font-medium text-[#33415c]">
              Secure backend services
            </p>
          </div>
          <div>
            <p className="text-4xl font-semibold">Cloud</p>
            <p className="mt-2 text-sm font-medium text-[#33415c]">
              Reliable launch operations
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#001233] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold tracking-[0.18em]">DEEPTUNIX</p>
          <p className="text-sm text-white/60">
            Digital products, APIs, and cloud systems.
          </p>
        </div>
      </footer>
    </main>
  );
}
