import Image from "next/image";
import { EngineeringStage } from "@/components/engineering-stage";

export default function Home() {
  return (
    <EngineeringStage>
      <main className="pointer-events-none mx-auto flex w-full max-w-[90rem] flex-1 flex-col items-center px-6 pt-8 compact:pt-5 text-center landscape:items-start landscape:justify-center landscape:px-[6vw] landscape:py-6 short:py-2 landscape:text-left">
        <Image
          src="/logo_2.png"
          alt="Deeptunix"
          width={512}
          height={683}
          priority
          className="h-auto w-24 compact:w-14 landscape:w-36 short:w-14"
        />
        <h1 className="mt-5 text-[min(3rem,12vw)] leading-tight font-semibold compact:mt-3 tracking-tight landscape:mt-9 landscape:text-[clamp(2.25rem,6vw,5.5rem)] landscape:leading-none short:mt-3">
          Coming soon
        </h1>
        <p className="mt-3 compact:mt-1 text-lg text-[#33415c] landscape:mt-5 landscape:text-xl short:mt-2">
          Think. Tune. Transform.
        </p>
        <a
          className="pointer-events-auto mt-5 compact:mt-3 inline-flex min-h-12 items-center rounded-full bg-[#001845] px-7 font-medium text-white transition-colors hover:bg-[#0353a4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0466c8] landscape:mt-9 short:mt-4"
          href="mailto:deeptunix@gmail.com"
        >
          deeptunix@gmail.com
        </a>
      </main>
    </EngineeringStage>
  );
}
