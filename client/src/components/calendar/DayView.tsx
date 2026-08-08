import type { Task } from "@/lib/types";
import { formatDayHeading, isSameDay } from "@/lib/date";
import CalendarNav from "@/components/calendar/CalendarNav";
import TaskItem from "@/components/TaskItem";

type DayViewProps = {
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

export default function DayView({
  tasks,
  selectedDate,
  onDateChange,
  onToggle,
  onEdit,
  onDelete,
}: DayViewProps) {
  const unscheduled = tasks.filter((t) => !t.startAt);
  const scheduled = tasks
    .filter((t) => t.startAt && isSameDay(new Date(t.startAt), selectedDate))
    .sort(
      (a, b) =>
        new Date(a.startAt as string).getTime() -
        new Date(b.startAt as string).getTime(),
    );

  const today = new Date();

  return (
    <div className="flex flex-col gap-4">
      <CalendarNav
        label={formatDayHeading(selectedDate)}
        onPrev={() =>
          onDateChange(
            new Date(
              selectedDate.getFullYear(),
              selectedDate.getMonth(),
              selectedDate.getDate() - 1,
            ),
          )
        }
        onNext={() =>
          onDateChange(
            new Date(
              selectedDate.getFullYear(),
              selectedDate.getMonth(),
              selectedDate.getDate() + 1,
            ),
          )
        }
        onToday={() => onDateChange(today)}
      />

      {unscheduled.length > 0 ? (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Unscheduled
          </p>
          <ul className="flex flex-col gap-2">
            {unscheduled.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
          Scheduled
        </p>
        {scheduled.length === 0 ? (
          <p className="rounded-lg border border-dashed border-zinc-200 px-3 py-6 text-center text-sm text-zinc-400">
            No tasks scheduled for this day.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {scheduled.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
