import { z } from "zod";
import { tasksRepository as repo } from "../repositories/tasks.repositories.js";
import { AppError } from "../errors/app-error.js";
import type { CreateTaskInput, UpdateTaskInput } from "../schemas/task.schema.js";

export function listTasks() {
  return repo.findAll();
}

export function getTask(id: string) {
      if (!z.string().uuid().safeParse(id).success) throw new AppError(400, "ID inválido");
  const task = repo.findById(id);
  if (!task) throw new AppError(404, "Task não encontrada");
  return task;
}

export function createTask(data: CreateTaskInput) {
  return repo.create(data);
}

export function updateTask(id: string, data: UpdateTaskInput) {
  const updated = repo.update(id, data);
  if (!updated) throw new AppError(404, "Task não encontrada");
  return updated;
}

export function deleteTask(id: string) {
  const ok = repo.remove(id);
  if (!ok) throw new AppError(404, "Task não encontrada");
}