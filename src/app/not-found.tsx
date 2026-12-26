import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-[#33415c]">
        The new Deeptunix website is coming soon.
      </p>
      <Link
        className="mt-8 font-medium text-[#0353a4] underline underline-offset-4"
        href="/"
      >
        Go to the home page
      </Link>
    </main>
  );
}
