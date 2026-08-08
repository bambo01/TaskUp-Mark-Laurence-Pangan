import type { FilterValue, Task } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Request failed with status ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}

export function fetchTasks(params: { search?: string; filter?: FilterValue }): Promise<Task[]> {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.filter && params.filter !== "all") query.set("filter", params.filter);
  const qs = query.toString();
  return request<Task[]>(`/api/tasks${qs ? `?${qs}` : ""}`);
}

export function createTask(data: {
  title: string;
  description?: string;
  startAt?: string | null;
  endAt?: string | null;
}): Promise<Task> {
  return request<Task>("/api/tasks", { method: "POST", body: JSON.stringify(data) });
}

export function updateTask(
  id: number,
  data: Partial<{
    title: string;
    description: string | null;
    completed: boolean;
    startAt: string | null;
    endAt: string | null;
  }>,
): Promise<Task> {
  return request<Task>(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(data) });
}

export function deleteTask(id: number): Promise<void> {
  return request<void>(`/api/tasks/${id}`, { method: "DELETE" });
}
