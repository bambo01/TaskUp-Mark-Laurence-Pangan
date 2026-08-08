"use client";

import { useCallback, useEffect, useState } from "react";
import { createTask, deleteTask, fetchTasks, updateTask } from "@/lib/api";
import type { FilterValue, Task, ViewValue } from "@/lib/types";
import SearchBar from "@/components/SearchBar";
import FilterTabs from "@/components/FilterTabs";
import TaskForm from "@/components/TaskForm";
import Navbar from "@/components/Navbar";
import Modal from "@/components/Modal";
import { LoadingState } from "@/components/Spinner";
import { useToast } from "@/components/Toast";
import DayView from "@/components/calendar/DayView";
import WeekView from "@/components/calendar/WeekView";
import MonthView from "@/components/calendar/MonthView";
import Footer from "@/components/Footer";

const MAX_WIDTH: Record<ViewValue, string> = {
  day: "max-w-5xl",
  week: "max-w-8xl",
  month: "max-w-4xl",
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [view, setView] = useState<ViewValue>("day");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { showError } = useToast();

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timeout);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks({ search: debouncedSearch, filter });
      setTasks(data);
    } catch {
      setError("Could not load tasks. Is the API server running?");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async (data: {
    title: string;
    description?: string;
    startAt?: string | null;
    endAt?: string | null;
  }) => {
    await createTask(data);
    await load();
    setIsAddOpen(false);
  };

  const handleToggle = async (id: number, completed: boolean) => {
    try {
      await updateTask(id, { completed });
      await load();
    } catch (err) {
      showError(err instanceof Error ? err.message : "Could not update task");
    }
  };

  const handleEdit = async (
    id: number,
    data: {
      title: string;
      description: string | null;
      startAt: string | null;
      endAt: string | null;
    },
  ) => {
    try {
      await updateTask(id, data);
      await load();
    } catch (err) {
      showError(err instanceof Error ? err.message : "Could not update task");
      throw err;
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTask(id);
      await load();
    } catch (err) {
      showError(err instanceof Error ? err.message : "Could not delete task");
    }
  };

  return (
    <div className="flex flex-1 flex-col ">
      <Navbar
        view={view}
        onViewChange={setView}
        onAddTask={() => setIsAddOpen(true)}
      />

      <div className="flex flex-1 justify-center px-4 py-10 sm:py-16">
        <main className={`w-full transition-[max-width] ${MAX_WIDTH[view]}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar value={search} onChange={setSearch} />
            <FilterTabs value={filter} onChange={setFilter} />
          </div>

          <div className="mt-4">
            {error ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            ) : loading ? (
              <LoadingState />
            ) : (
              <>
                {tasks.length === 0 ? (
                  <p className="px-1 pb-4 text-center text-sm text-zinc-400">
                    {search || filter !== "all"
                      ? "No tasks match your search/filter."
                      : "No tasks yet. Add one above."}
                  </p>
                ) : null}

                {view === "day" ? (
                  <DayView
                    tasks={tasks}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onToggle={handleToggle}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ) : view === "week" ? (
                  <WeekView
                    tasks={tasks}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onToggle={handleToggle}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ) : (
                  <MonthView
                    tasks={tasks}
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onSelectDay={(date) => {
                      setSelectedDate(date);
                      setView("day");
                    }}
                    onToggle={handleToggle}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {isAddOpen ? (
        <Modal title="Add Task" onClose={() => setIsAddOpen(false)}>
          <TaskForm onAdd={handleAdd} />
        </Modal>
      ) : null}

      <Footer />
    </div>
  );
}
