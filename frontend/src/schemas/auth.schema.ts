import { z } from "zod";
const strongPassword = z.string().min(10, "Use at least 10 characters").regex(/[a-z]/, "Add a lowercase letter").regex(/[A-Z]/, "Add an uppercase letter").regex(/[0-9]/, "Add a number");
export const loginSchema = z.object({ email: z.string().email("Enter a valid email address"), password: z.string().min(1, "Password is required") });
export const registerSchema = z.object({ name: z.string().trim().min(2, "Enter your name").max(80), email: z.string().email("Enter a valid email address"), password: strongPassword, confirmPassword: z.string() }).refine(v => v.password === v.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match" });
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
