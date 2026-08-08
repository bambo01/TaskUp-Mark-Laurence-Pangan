import type { Task } from "@/lib/types";
import {
  addDays,
  formatWeekRange,
  isSameDay,
  startOfWeek,
  WEEKDAY_LABELS,
} from "@/lib/date";
import CalendarNav from "@/components/calendar/CalendarNav";
import TaskItem from "@/components/TaskItem";

type WeekViewProps = {
  tasks: Task[];
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onToggle: (id: number, completed: boolean) => Promise<void>;
  onEdit: (
    id: number,
    data: {
      title: string;
      description: string | null;
      startAt: string | null;
      endAt: string | null;
    },
  ) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export default function WeekView({
  tasks,
  selectedDate,
  onDateChange,
  onToggle,
  onEdit,
  onDelete,
}: WeekViewProps) {
  const weekStart = startOfWeek(selectedDate);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const today = new Date();

  return (
    <div className="flex flex-col gap-4">
      <CalendarNav
        label={formatWeekRange(weekStart)}
        onPrev={() => onDateChange(addDays(weekStart, -7))}
        onNext={() => onDateChange(addDays(weekStart, 7))}
        onToday={() => onDateChange(today)}
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-7">
        {days.map((day, i) => {
          const dayTasks = tasks
            .filter((t) => t.startAt && isSameDay(new Date(t.startAt), day))
            .sort(
              (a, b) =>
                new Date(a.startAt as string).getTime() -
                new Date(b.startAt as string).getTime(),
            );
          const isToday = isSameDay(day, today);

          return (
            <div
              key={i}
              className={`flex flex-col gap-2 rounded-lg border p-2 ${
                isToday
                  ? "border-primary/40 bg-primary/5"
                  : "border-zinc-200 bg-white"
              }`}
            >
              <div className="flex items-baseline justify-between sm:flex-col sm:items-start sm:gap-0.5">
                <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  {WEEKDAY_LABELS[i]}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    isToday ? "text-primary" : "text-zinc-900"
                  }`}
                >
                  {day.getDate()}
                </span>
              </div>

              <ul className="flex flex-col gap-2">
                {dayTasks.length === 0 ? (
                  <li className="text-xs text-zinc-300">—</li>
                ) : (
                  dayTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={onToggle}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ))
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
