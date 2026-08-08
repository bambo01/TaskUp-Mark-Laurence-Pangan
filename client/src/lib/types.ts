export type Task = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  startAt: string | null;
  endAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type FilterValue = "all" | "active" | "late" | "completed";

export type ViewValue = "day" | "week" | "month";
