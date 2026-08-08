"use client";

import { useState } from "react";
import {
  HiOutlineCalendar,
  HiOutlinePencil,
  HiOutlineTrash,
} from "react-icons/hi";
import TaskEditModal, { type TaskEditData } from "@/components/TaskEditModal";
import type { Task } from "@/lib/types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: number, completed: boolean) => Promise<void>;
  onEdit?: (id: number, data: TaskEditData) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

function formatSchedule(
  startAt: string | null,
  endAt: string | null,
): string | null {
  if (!startAt && !endAt) return null;
  const opts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  };
  if (startAt && endAt) {
    const start = new Date(startAt);
    const end = new Date(endAt);
    const sameDay = start.toDateString() === end.toDateString();
    const startLabel = start.toLocaleString(undefined, opts);
    const endLabel = sameDay
      ? end.toLocaleTimeString(undefined, {
          hour: "numeric",
          minute: "2-digit",
        })
      : end.toLocaleString(undefined, opts);
    return `${startLabel} – ${endLabel}`;
  }
  const only = new Date((startAt ?? endAt)!);
  return `${startAt ? "Starts" : "Ends"} ${only.toLocaleString(undefined, opts)}`;
}

export default function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  };

  const schedule = formatSchedule(task.startAt, task.endAt);

  return (
    <li className="flex items-start gap-3 rounded-lg border border-zinc-200 bg-white p-3">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={busy}
        aria-label={
          task.completed ? "Mark task incomplete" : "Mark task complete"
        }
        className="mt-1 h-4 w-4 shrink-0 accent-primary"
      />
      <div className="min-w-0 flex-1">
        <p
          className={`break-words text-sm font-medium ${
            task.completed ? "text-zinc-400 line-through" : "text-zinc-900"
          }`}
        >
          {task.title}
        </p>
        {task.description ? (
          <p
            className={`mt-0.5 break-words text-sm ${
              task.completed ? "text-zinc-300 line-through" : "text-zinc-500"
            }`}
          >
            {task.description}
          </p>
        ) : null}
        {schedule ? (
          <p className="mt-1 flex items-center gap-1 text-xs text-zinc-400">
            <HiOutlineCalendar className="h-3.5 w-3.5 shrink-0" />
            {schedule}
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 gap-1">
        {onEdit ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            disabled={busy}
            aria-label="Edit task"
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 cursor-pointer"
          >
            <HiOutlinePencil className="h-4 w-4" />
          </button>
        ) : null}
        <button
          type="button"
          onClick={handleDelete}
          disabled={busy}
          aria-label="Delete task"
          className="rounded-md p-1.5 text-zinc-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 cursor-pointer"
        >
          <HiOutlineTrash className="h-4 w-4" />
        </button>
      </div>

      {isEditing && onEdit ? (
        <TaskEditModal
          task={task}
          onClose={() => setIsEditing(false)}
          onSave={(data) => onEdit(task.id, data)}
        />
      ) : null}
    </li>
  );
}
