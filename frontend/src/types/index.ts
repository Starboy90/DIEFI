export type Goal = "WEIGHT_LOSS" | "WEIGHT_GAIN" | "MUSCLE_GAIN" | "MAINTENANCE" | "GENERAL_FITNESS" | "SPORTS_PERFORMANCE";
export type DietType = "VEGETARIAN" | "VEGAN" | "EGGETARIAN" | "NON_VEGETARIAN" | "PESCATARIAN" | "KETO_LOW_CARB" | "OTHER";
export type ActivityLevel = "SEDENTARY" | "LIGHTLY_ACTIVE" | "MODERATELY_ACTIVE" | "VERY_ACTIVE" | "ATHLETE";
export type PlanDuration = "DAILY" | "WEEKLY" | "MONTHLY";
export interface DietProfile {
  age: number; heightCm: number; currentWeightKg: number; targetWeightKg?: number;
  goal: Goal; goalPace: "GRADUAL" | "MODERATE" | "CUSTOM";
  dietType: DietType; activityLevel: ActivityLevel; allergies: string[];
  dislikedFoods: string[]; preferredCuisines: string[]; mealFrequency: number;
  supplements: string[]; planDuration: PlanDuration;
}
export interface Meal {
  id: string; type: string; title: string; time: string; description: string;
  ingredients: string[]; portion: string; calories: number; protein: number;
  carbs: number; fat: number; eaten: boolean; favorite: boolean;
}
export interface PlanDay { day: string; date: string; meals: Meal[] }
export interface DietPlan { id: string; version: number; duration: PlanDuration; days: PlanDay[]; createdAt: string }
export interface User { id: string; name: string; email: string }
export interface AuthResponse { user: User; accessToken: string }
export interface ChatMessage { id: string; role: "user" | "assistant"; content: string; createdAt: string }
export interface ShoppingItem { id: string; name: string; amount: string; category: string; checked: boolean }
