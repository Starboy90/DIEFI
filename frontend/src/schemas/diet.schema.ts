import { z } from "zod";
export const dietProfileSchema = z.object({
  age: z.coerce.number().int().min(18, "This demo is for adults 18+").max(100),
  heightCm: z.coerce.number().min(100).max(250),
  currentWeightKg: z.coerce.number().min(30).max(300),
  targetWeightKg: z.union([z.coerce.number().min(30).max(300), z.nan()]).optional(),
  goal: z.enum(["WEIGHT_LOSS", "WEIGHT_GAIN", "MUSCLE_GAIN", "MAINTENANCE", "GENERAL_FITNESS", "SPORTS_PERFORMANCE"]),
  goalPace: z.enum(["GRADUAL", "MODERATE", "CUSTOM"]),
  dietType: z.enum(["VEGETARIAN", "VEGAN", "EGGETARIAN", "NON_VEGETARIAN", "PESCATARIAN", "KETO_LOW_CARB", "OTHER"]),
  activityLevel: z.enum(["SEDENTARY", "LIGHTLY_ACTIVE", "MODERATELY_ACTIVE", "VERY_ACTIVE", "ATHLETE"]),
  allergies: z.string(), dislikedFoods: z.string(), preferredCuisines: z.string(),
  mealFrequency: z.coerce.number().int().min(2).max(6), supplements: z.string(), planDuration: z.enum(["DAILY", "WEEKLY", "MONTHLY"])
});
