import { randomUUID } from "node:crypto";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../schemas/task.schema.js";

const tasks = new Map<string, Task>();

export const tasksRepository = {
  findAll(): Task[] {
    return [...tasks.values()];
  },
  findById(id: string): Task | undefined {
    return tasks.get(id);
  },
  create(data: CreateTaskInput): Task {
    const now = new Date().toISOString();
    const task: Task = {
      id: randomUUID(),
      title: data.title,
      description: data.description,
      status: data.status ?? "pending",
      priority: data.priority ?? "medium",
      createdAt: now,
      updatedAt: now,
    };
    tasks.set(task.id, task);
    return task;
  },
  update(id: string, data: UpdateTaskInput): Task | undefined {
    const task = tasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...data, updatedAt: new Date().toISOString() };
    tasks.set(id, updated);
    return updated;
  },
  remove(id: string): boolean {
    return tasks.delete(id);
  },
};