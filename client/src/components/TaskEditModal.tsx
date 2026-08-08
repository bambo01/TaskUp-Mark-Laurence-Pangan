"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { toDatetimeLocal } from "@/lib/date";
import type { Task } from "@/lib/types";

export type TaskEditData = {
  title: string;
  description: string | null;
  startAt: string | null;
  endAt: string | null;
};

type TaskEditModalProps = {
  task: Task;
  onSave: (data: TaskEditData) => Promise<void>;
  onClose: () => void;
};

const inputClass =
  "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500";

export default function TaskEditModal({
  task,
  onSave,
  onClose,
}: TaskEditModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [startAt, setStartAt] = useState(toDatetimeLocal(task.startAt));
  const [hasEnd, setHasEnd] = useState(Boolean(task.endAt));
  const [endAt, setEndAt] = useState(toDatetimeLocal(task.endAt));
  const [busy, setBusy] = useState(false);

  const invalidRange = Boolean(hasEnd && startAt && endAt && endAt < startAt);

  const toggleHasEnd = (checked: boolean) => {
    setHasEnd(checked);
    if (!checked) setEndAt("");
  };

  const handleSave = async () => {
    if (!title.trim() || busy || invalidRange) return;
    setBusy(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim() || null,
        startAt: startAt ? new Date(startAt).toISOString() : null,
        endAt: hasEnd && endAt ? new Date(endAt).toISOString() : null,
      });
      onClose();
    } catch {
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Edit Task" onClose={onClose}>
      <div className="flex flex-col gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          aria-label="Edit task title"
          autoFocus
          className={inputClass}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          aria-label="Edit task description"
          rows={2}
          className={`resize-none ${inputClass}`}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-zinc-500">
            Start
            <input
              type="datetime-local"
              value={startAt}
              onChange={(e) => setStartAt(e.target.value)}
              aria-label="Edit start date and time"
              className={inputClass}
            />
          </label>
          <div className="flex flex-1 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 cursor-pointer">
              <input
                type="checkbox"
                checked={hasEnd}
                onChange={(e) => toggleHasEnd(e.target.checked)}
                aria-label="Edit: include an end date and time"
                className="h-3.5 w-3.5 accent-secondary cursor-pointer"
              />
              End
            </label>
            {hasEnd ? (
              <input
                type="datetime-local"
                value={endAt}
                onChange={(e) => setEndAt(e.target.value)}
                aria-label="Edit end date and time"
                min={startAt || undefined}
                className={inputClass}
              />
            ) : (
              <p className="rounded-lg border border-dashed border-zinc-200 px-3 py-2 text-sm text-zinc-400">
                No end time
              </p>
            )}
          </div>
        </div>
        {invalidRange ? (
          <p className="text-xs text-red-600">End must be after start.</p>
        ) : null}
        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!title.trim() || busy || invalidRange}
            className="rounded-lg bg-primary  px-4 py-1.5 text-sm font-medium text-white hover:bg-primary/80 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
}
