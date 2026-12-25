import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { AppError } from "../errors/app-error.js";

export function validateBody(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details = result.error.issues.map((i) => ({
        campo: i.path.join("."),
        mensagem: i.message,
      }));
      return next(new AppError(400, "Dados inválidos", details));
    }
    req.body = result.data;
    next();
  };
}