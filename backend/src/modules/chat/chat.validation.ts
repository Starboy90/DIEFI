import { z } from "zod";
export const createSessionSchema=z.object({body:z.object({title:z.string().trim().max(120).optional()})});
export const sessionParamsSchema=z.object({params:z.object({sessionId:z.string().min(1)})});
export const sendMessageSchema=z.object({params:z.object({sessionId:z.string().min(1)}),body:z.object({content:z.string().trim().min(1).max(4000)})});
