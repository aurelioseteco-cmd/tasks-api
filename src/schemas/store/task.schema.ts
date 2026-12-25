import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(1, "title é obrigatório"),
  description: z.string().optional(),
});

export const updateTaskSchema = createTaskSchema.partial();

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;