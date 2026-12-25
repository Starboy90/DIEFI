import { z } from "zod";
const profile = z.object({
  age: z.number().int().min(18).max(100), heightCm: z.number().min(100).max(250), currentWeightKg: z.number().min(30).max(300),
  targetWeightKg: z.number().min(30).max(300).optional(),
  goal: z.enum(["WEIGHT_LOSS","WEIGHT_GAIN","MUSCLE_GAIN","MAINTENANCE","GENERAL_FITNESS","SPORTS_PERFORMANCE"]),
  goalPace: z.enum(["GRADUAL","MODERATE","CUSTOM"]),
  dietType: z.enum(["VEGETARIAN","VEGAN","EGGETARIAN","NON_VEGETARIAN","PESCATARIAN","KETO_LOW_CARB","OTHER"]),
  activityLevel: z.enum(["SEDENTARY","LIGHTLY_ACTIVE","MODERATELY_ACTIVE","VERY_ACTIVE","ATHLETE"]),
  allergies: z.array(z.string().max(80)).max(30), dislikedFoods: z.array(z.string().max(80)).max(50), preferredCuisines: z.array(z.string().max(80)).max(20),
  mealFrequency: z.number().int().min(2).max(6), supplements: z.array(z.string().max(80)).max(20), planDuration: z.enum(["DAILY","WEEKLY","MONTHLY"])
});
export const upsertProfileSchema = z.object({ body: profile });
export const createPlanSchema = z.object({ body: profile });
export const planParamsSchema = z.object({ params: z.object({ planId: z.string().min(1) }), body: z.object({}).optional(), query: z.object({}).optional() });
