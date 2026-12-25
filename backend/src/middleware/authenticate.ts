import type { RequestHandler } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { HttpError } from "../utils/http-error";
export const authenticate: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next(new HttpError(401, "Authentication required", "UNAUTHENTICATED"));
  try {
    const token = header.slice(7);
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    if (typeof decoded.sub !== "string") throw new Error("Invalid token subject");
    req.auth = { userId: decoded.sub };
    next();
  } catch { next(new HttpError(401, "Invalid or expired access token", "INVALID_TOKEN")); }
};
