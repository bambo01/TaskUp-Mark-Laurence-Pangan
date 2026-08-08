import type { Task } from "@/lib/types";
import { addMonths, formatMonthYear, getMonthGrid, isSameDay, WEEKDAY_LABELS } from "@/lib/date";
import CalendarNav from "@/components/calendar/CalendarNav";

const MAX_VISIBLE_TASKS = 3;

type MonthViewProps = {
  tasks: Task[];
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onSelectDay: (date: Date) => void;
  onToggle: (id: number, completed: boolean) => Promise<void>;
};

export default function MonthView({ tasks, selectedDate, onDateChange, onSelectDay, onToggle }: MonthViewProps) {
  const days = getMonthGrid(selectedDate);
  const today = new Date();
  const currentMonth = selectedDate.getMonth();

  return (
    <div className="flex flex-col gap-4">
      <CalendarNav
        label={formatMonthYear(selectedDate)}
        onPrev={() => onDateChange(addMonths(selectedDate, -1))}
        onNext={() => onDateChange(addMonths(selectedDate, 1))}
        onToday={() => onDateChange(today)}
      />

      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="bg-zinc-50 px-1.5 py-1.5 text-center text-xs font-semibold uppercase tracking-wide text-zinc-400"
          >
            {label}
          </div>
        ))}

        {days.map((day, i) => {
          const dayTasks = tasks
            .filter((t) => t.startAt && isSameDay(new Date(t.startAt), day))
            .sort((a, b) => new Date(a.startAt as string).getTime() - new Date(b.startAt as string).getTime());
          const isToday = isSameDay(day, today);
          const isCurrentMonth = day.getMonth() === currentMonth;
          const visible = dayTasks.slice(0, MAX_VISIBLE_TASKS);
          const overflow = dayTasks.length - visible.length;

          return (
            <button
              key={i}
              type="button"
              onClick={() => onSelectDay(day)}
              className={`flex min-h-24 flex-col items-stretch gap-1 p-1.5 text-left transition-colors sm:min-h-28 ${
                isCurrentMonth
                  ? "bg-white"
                  : "bg-zinc-50"
              } hover:bg-zinc-100`}
            >
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                  isToday
                    ? "bg-primary font-semibold text-white"
                    : isCurrentMonth
                      ? "text-zinc-700"
                      : "text-zinc-300"
                }`}
              >
                {day.getDate()}
              </span>

              <div className="flex flex-col gap-0.5">
                {visible.map((task) => (
                  <span
                    key={task.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle(task.id, !task.completed);
                    }}
                    className={`truncate rounded px-1 py-0.5 text-[11px] leading-tight ${
                      task.completed
                        ? "bg-zinc-100 text-zinc-400 line-through"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {task.title}
                  </span>
                ))}
                {overflow > 0 ? (
                  <span className="text-[11px] text-zinc-400">+{overflow} more</span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
