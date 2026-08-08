import type { FilterValue } from "@/lib/types";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "late", label: "Late" },
  { value: "completed", label: "Completed" },
];

type FilterTabsProps = {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
};

export default function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <div
      className="flex flex-wrap gap-1.5"
      role="tablist"
      aria-label="Filter tasks"
    >
      {FILTERS.map((f) => {
        const active = f.value === value;
        return (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.value)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              active
                ? "bg-primary text-white hover:bg-primary/80"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
