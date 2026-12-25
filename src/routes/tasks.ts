import { Router } from "express";
import { tasksController } from "../controllers/tasks.controllers.js";
import { validateBody } from "../middlewares/validate.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/task.schema.js";

export const tasksRouter = Router();

tasksRouter.get("/", tasksController.list);
tasksRouter.get("/:id", tasksController.get);
tasksRouter.post("/", validateBody(createTaskSchema), tasksController.create);
tasksRouter.patch("/:id", validateBody(updateTaskSchema), tasksController.update);
tasksRouter.delete("/:id", tasksController.remove);