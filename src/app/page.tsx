import Image from "next/image";
import { TuningScale } from "@/components/tuning-scale";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-14 short:py-4 text-center">
        <Image
          src="/logo_2.png"
          alt="Deeptunix"
          width={512}
          height={683}
          priority
          className="h-auto w-40 sm:w-48 short:w-20"
        />
        <h1 className="mt-10 short:mt-4 text-5xl font-semibold tracking-tight sm:text-7xl short:text-4xl">
          Coming soon
        </h1>
        <p className="mt-5 short:mt-2 text-lg text-[#33415c] sm:text-xl">
          Think. Tune. Transform.
        </p>
        <a
          className="mt-10 short:mt-5 inline-flex min-h-12 items-center rounded-full bg-[#001845] px-7 font-medium text-white transition-colors hover:bg-[#0353a4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0466c8]"
          href="mailto:deeptunix@gmail.com"
        >
          deeptunix@gmail.com
        </a>
      </main>
      <TuningScale />
    </div>
  );
}
