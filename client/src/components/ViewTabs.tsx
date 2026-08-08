import type { ViewValue } from "@/lib/types";

const VIEWS: { value: ViewValue; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

type ViewTabsProps = {
  value: ViewValue;
  onChange: (value: ViewValue) => void;
};

export default function ViewTabs({ value, onChange }: ViewTabsProps) {
  return (
    <div
      className="flex gap-1 rounded-full bg-cream p-1"
      role="tablist"
      aria-label="Select view"
    >
      {VIEWS.map((v) => {
        const active = v.value === value;
        return (
          <button
            key={v.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(v.value)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              active
                ? " text-white shadow-sm bg-primary"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {v.label}
          </button>
        );
      })}
    </div>
  );
}
