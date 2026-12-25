import type { Request, Response } from "express";
import {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "../services/tasks.service.js";

export const tasksController = {
  list(_req: Request, res: Response): void {
    res.json(listTasks());
  },
  get(req: Request<{ id: string }>, res: Response): void {
    res.json(getTask(req.params.id));
  },
  create(req: Request, res: Response): void {
    res.status(201).json(createTask(req.body));
  },
  update(req: Request<{ id: string }>, res: Response): void {
    res.json(updateTask(req.params.id, req.body));
  },
  remove(req: Request<{ id: string }>, res: Response): void {
    deleteTask(req.params.id);
    res.status(204).send();
  },
};