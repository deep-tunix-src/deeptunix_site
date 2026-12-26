const TICKS = Array.from({ length: 81 }, (_, index) => index - 40);

function tickHeight(offset: number) {
  if (offset === 0) return "h-14";
  if (offset % 10 === 0) return "h-9";
  if (offset % 5 === 0) return "h-6";
  return "h-3";
}

/** Decorative tuner dial: the needle comes to rest on the centre mark. */
export function TuningScale() {
  return (
    <div aria-hidden="true" className="relative h-20 w-full overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-1">
        {TICKS.map((offset) => (
          <span
            key={offset}
            className={`w-px shrink-0 bg-[#001233]/35 ${tickHeight(offset)} ${
              offset % 5 === 0 ? "" : "max-sm:hidden"
            }`}
          />
        ))}
      </div>
      <div className="needle absolute bottom-0 left-1/2 -ml-[1.5px] h-20 w-[3px] bg-[#0466c8]" />
    </div>
  );
}
