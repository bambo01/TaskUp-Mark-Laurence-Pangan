import { IoChevronBack, IoChevronForward } from "react-icons/io5";

type CalendarNavProps = {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
};

export default function CalendarNav({ label, onPrev, onNext, onToday }: CalendarNavProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-zinc-900">{label}</h2>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onToday}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
        >
          Today
        </button>
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous"
          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
        >
          <IoChevronBack className="text-base" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next"
          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
        >
          <IoChevronForward className="text-base" />
        </button>
      </div>
    </div>
  );
}
