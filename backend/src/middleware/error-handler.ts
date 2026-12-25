import type { ErrorRequestHandler, RequestHandler } from "express";
import { Prisma } from "@prisma/client";
import { HttpError } from "../utils/http-error";
export const notFound: RequestHandler = (req, _res, next) => next(new HttpError(404, `Route not found: ${req.method} ${req.path}`, "NOT_FOUND"));
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) return res.status(error.statusCode).json({ success: false, message: error.message, code: error.code });
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return res.status(409).json({ success: false, message: "A record with this value already exists.", code: "DUPLICATE_RECORD" });
  if (error instanceof SyntaxError && "body" in error) return res.status(400).json({ success: false, message: "Malformed JSON body." });
  console.error("Unhandled API error:", error);
  return res.status(500).json({ success: false, message: "Internal server error." });
};
