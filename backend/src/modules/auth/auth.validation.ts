import { z } from "zod";
export const authBodySchema = z.object({ body: z.object({}).passthrough() });
export const registerSchema = z.object({ body: z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254).transform(v => v.toLowerCase()),
  password: z.string().min(10).max(128).regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/)
}) });
export const loginSchema = z.object({ body: z.object({
  email: z.string().trim().email().max(254).transform(v => v.toLowerCase()),
  password: z.string().min(1).max(128)
}) });
