import { STEPS } from "@/components/robot/steps";

const TICKS = Array.from({ length: 81 }, (_, index) => index - 40);

function tickHeight(offset: number) {
  if (offset === 0) return "h-14";
  if (offset % 10 === 0) return "h-9";
  if (offset % 5 === 0) return "h-6";
  return "h-3";
}

const position = (mark: number) => `${((mark + 40) / 80) * 100}%`;

type TuningScaleProps = {
  active: number | null;
  onSelect: (index: number) => void;
};

/** Tuner dial: the needle rests on the engineering stage being shown. */
export function TuningScale({ active, onSelect }: TuningScaleProps) {
  return (
    <div className="relative h-32 w-full short:h-20 shrink-0">
      <div role="group" aria-label="Engineering stages" className="absolute inset-x-1 top-0 h-11 short:h-9">
        {STEPS.map(({ id, label, mark }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === index}
            onClick={() => onSelect(index)}
            style={{ left: position(mark) }}
            className={`absolute inset-y-0 -translate-x-1/2 cursor-pointer rounded-md px-1 text-[0.6875rem] max-[359px]:text-[0.625rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0466c8] sm:px-4 sm:text-base ${
              active === index ? "text-[#0353a4]" : "text-[#4a566d] hover:text-[#001233]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 overflow-hidden short:h-11">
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
        <div className="absolute inset-x-1 bottom-0 h-20">
          <div
            className="absolute bottom-0 h-20 transition-[left] duration-1000 ease-[cubic-bezier(0.34,1.4,0.5,1)] motion-reduce:transition-none"
            style={{ left: position(active === null ? 0 : STEPS[active].mark) }}
          >
            <div className="needle -ml-[1.5px] h-20 w-[3px] bg-[#0466c8]" />
          </div>
        </div>
      </div>
    </div>
  );
}
