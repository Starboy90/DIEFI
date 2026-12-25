import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { HttpError } from "../utils/http-error";
export const validate = (schema: ZodType): RequestHandler => (req, _res, next) => {
  const parsed = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!parsed.success) return next(new HttpError(422, "Validation failed", "VALIDATION_ERROR"));
  if (parsed.data && typeof parsed.data === "object" && "body" in parsed.data) req.body = parsed.data.body;
  next();
};
