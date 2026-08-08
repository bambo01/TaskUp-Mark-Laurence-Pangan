"use client";

import { useState, FormEvent } from "react";
import { useToast } from "@/components/Toast";

type TaskFormProps = {
  onAdd: (data: { title: string; description?: string; startAt?: string | null; endAt?: string | null }) => Promise<void>;
};

const inputClass =
  "flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500";

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startAt, setStartAt] = useState("");
  const [hasEnd, setHasEnd] = useState(false);
  const [endAt, setEndAt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const { showError } = useToast();

  const invalidRange = Boolean(hasEnd && startAt && endAt && endAt < startAt);

  const toggleHasEnd = (checked: boolean) => {
    setHasEnd(checked);
    if (!checked) {
      setEndAt("");
      if (dateError === "End must not be in the past.") setDateError(null);
    }
  };

  const handleStartChange = (value: string) => {
    setStartAt(value);
    setDateError(value && new Date(value).getTime() < Date.now() ? "Start must not be in the past." : null);
  };

  const handleEndChange = (value: string) => {
    setEndAt(value);
    setDateError(value && new Date(value).getTime() < Date.now() ? "End must not be in the past." : null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || submitting || invalidRange || dateError) return;
    if (startAt && new Date(startAt).getTime() < Date.now()) {
      setDateError("Start must not be in the past.");
      return;
    }
    if (hasEnd && endAt && new Date(endAt).getTime() < Date.now()) {
      setDateError("End must not be in the past.");
      return;
    }

    setSubmitting(true);
    try {
      await onAdd({
        title: title.trim(),
        description: description.trim() || undefined,
        startAt: startAt ? new Date(startAt).toISOString() : null,
        endAt: hasEnd && endAt ? new Date(endAt).toISOString() : null,
      });
      setTitle("");
      setDescription("");
      setStartAt("");
      setHasEnd(false);
      setEndAt("");
    } catch (err) {
      showError(err instanceof Error ? err.message : "Could not add task");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          aria-label="Task title"
          required
          className={inputClass}
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          aria-label="Task description"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-zinc-500">
            Start
            <input
              type="datetime-local"
              value={startAt}
              onChange={(e) => handleStartChange(e.target.value)}
              aria-label="Start date and time"
              className={inputClass}
            />
          </label>
          <div className="flex flex-1 flex-col gap-1">
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
              <input
                type="checkbox"
                checked={hasEnd}
                onChange={(e) => toggleHasEnd(e.target.checked)}
                aria-label="Add an end date and time"
                className="h-3.5 w-3.5 accent-zinc-900"
              />
              End
            </label>
            {hasEnd ? (
              <input
                type="datetime-local"
                value={endAt}
                onChange={(e) => handleEndChange(e.target.value)}
                aria-label="End date and time"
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
        <button
          type="submit"
          disabled={!title.trim() || submitting || invalidRange}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5"
        >
          Add Task
        </button>
      </div>
      {invalidRange ? <p className="text-xs text-red-600">End must be after start.</p> : null}
    </form>
  );
}
