import { Router, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../../prisma/prisma";

const router = Router();

const FILTERS = ["all", "active", "late", "completed"] as const;
type Filter = (typeof FILTERS)[number];

function parseFilter(value: unknown): Filter {
  return typeof value === "string" && (FILTERS as readonly string[]).includes(value)
    ? (value as Filter)
    : "all";
}

const INVALID_DATE = Symbol("invalid-date");

// undefined = field not provided (leave as-is), null = clear the field, Date = set the field
function parseDate(value: unknown): Date | null | undefined | typeof INVALID_DATE {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  if (typeof value !== "string") return INVALID_DATE;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? INVALID_DATE : date;
}

// GET /api/tasks?search=&filter=all|active|late|completed
router.get("/", async (req: Request, res: Response) => {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const filter = parseFilter(req.query.filter);

  const where: Prisma.TaskWhereInput = {};

  if (search) {
    where.title = { contains: search, mode: "insensitive" };
  }

  if (filter === "active") {
    where.completed = false;
  } else if (filter === "completed") {
    where.completed = true;
  } else if (filter === "late") {
    // Not completed, and its due time (endAt if set, otherwise startAt) is in the past.
    const now = new Date();
    where.completed = false;
    where.OR = [
      { endAt: { lt: now } },
      { endAt: null, startAt: { lt: now } },
    ];
  }

  const tasks = await prisma.task.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  res.json(tasks);
});

// POST /api/tasks
router.post("/", async (req: Request, res: Response) => {
  const { title, description, startAt: startAtRaw, endAt: endAtRaw } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const startAt = parseDate(startAtRaw);
  const endAt = parseDate(endAtRaw);

  if (startAt === INVALID_DATE || endAt === INVALID_DATE) {
    return res.status(400).json({ error: "startAt/endAt must be valid dates" });
  }

  if (startAt && endAt && endAt < startAt) {
    return res.status(400).json({ error: "endAt cannot be before startAt" });
  }

  const task = await prisma.task.create({
    data: {
      title: title.trim(),
      description: typeof description === "string" && description.trim() ? description.trim() : null,
      startAt: startAt ?? null,
      endAt: endAt ?? null,
    },
  });

  res.status(201).json(task);
});

// PATCH /api/tasks/:id
router.patch("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }

  const { title, description, completed, startAt: startAtRaw, endAt: endAtRaw } = req.body ?? {};
  const data: Prisma.TaskUpdateInput = {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Title cannot be empty" });
    }
    data.title = title.trim();
  }

  if (description !== undefined) {
    data.description = typeof description === "string" && description.trim() ? description.trim() : null;
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be a boolean" });
    }
    data.completed = completed;
  }

  const startAt = parseDate(startAtRaw);
  const endAt = parseDate(endAtRaw);

  if (startAt === INVALID_DATE || endAt === INVALID_DATE) {
    return res.status(400).json({ error: "startAt/endAt must be valid dates" });
  }

  if (startAt !== undefined || endAt !== undefined) {
    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Task not found" });
    }

    const nextStartAt = startAt === undefined ? existing.startAt : startAt;
    const nextEndAt = endAt === undefined ? existing.endAt : endAt;

    if (nextStartAt && nextEndAt && nextEndAt < nextStartAt) {
      return res.status(400).json({ error: "endAt cannot be before startAt" });
    }

    if (startAt !== undefined) data.startAt = startAt;
    if (endAt !== undefined) data.endAt = endAt;
  }

  try {
    const task = await prisma.task.update({ where: { id }, data });
    res.json(task);
  } catch {
    res.status(404).json({ error: "Task not found" });
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }

  try {
    await prisma.task.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Task not found" });
  }
});

export default router;
