import { api } from "./api";
import type { DietPlan, DietProfile } from "@/types";
import { store } from "@/lib/storage";
const demo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
const mealSet = [
  { type: "Breakfast", time: "8:00 AM", title: "Moong dal chilla", description: "Lentil pancakes with mint chutney and curd.", ingredients: ["Moong dal", "Curd", "Mint", "Cucumber"], portion: "2 medium chillas", calories: 360, protein: 21, carbs: 48, fat: 9 },
  { type: "Lunch", time: "1:30 PM", title: "Balanced Indian thali", description: "Dal, whole grain roti, seasonal sabzi and salad.", ingredients: ["Toor dal", "Whole-wheat atta", "Seasonal vegetables", "Salad"], portion: "1 cup dal, 2 rotis, 1 cup sabzi", calories: 520, protein: 22, carbs: 78, fat: 13 },
  { type: "Snack", time: "5:00 PM", title: "Roasted chana chaat", description: "Roasted chana with tomato and lemon.", ingredients: ["Roasted chana", "Tomato", "Lemon"], portion: "1 medium bowl", calories: 210, protein: 11, carbs: 32, fat: 4 },
  { type: "Dinner", time: "8:00 PM", title: "Paneer bhurji & millet roti", description: "Paneer with vegetables and millet roti.", ingredients: ["Paneer", "Capsicum", "Tomato", "Bajra roti"], portion: "120 g paneer + 1 roti", calories: 440, protein: 28, carbs: 42, fat: 17 }
];
function demoPlan(profile: DietProfile): DietPlan {
  const count = profile.planDuration === "DAILY" ? 1 : profile.planDuration === "WEEKLY" ? 7 : 28;
  const days = Array.from({ length: count }, (_, index) => {
    const date = new Date(); date.setDate(date.getDate() + index);
    const meals = mealSet.slice(0, profile.mealFrequency <= 3 ? 3 : 4).map((m, i) => {
      const excluded = profile.allergies.some(allergen => m.ingredients.some(item => item.toLowerCase().includes(allergen.toLowerCase())));
      return {
        ...m, id: `${index}-${i}-${Math.random().toString(36).slice(2, 7)}`,
        title: excluded ? "Ingredient-safe alternative needed" : profile.dietType === "VEGAN" ? m.title.replace("Paneer", "Tofu").replace("curd", "soy yogurt") : m.title,
        description: excluded ? "The original suggestion matched an allergy exclusion. Choose a verified alternative and check labels and cross-contact." : m.description,
        ingredients: excluded ? ["Choose a verified allergen-free protein", "Vegetables", "Suitable whole grain"] : m.ingredients,
        eaten: false, favorite: false
      };
    });
    return { day: date.toLocaleDateString("en-US", { weekday: "long" }), date: date.toISOString().slice(0, 10), meals };
  });
  return { id: crypto.randomUUID(), version: 1, duration: profile.planDuration, days, createdAt: new Date().toISOString() };
}
export const dietService = {
  async saveProfile(profile: DietProfile) {
    if (demo) { store.setProfile(profile); return profile; }
    const { data } = await api.put("/diet/profile", profile); store.setProfile(profile); return data.data;
  },
  async generatePlan(profile: DietProfile): Promise<DietPlan> {
    if (demo) { await new Promise(r => setTimeout(r, 600)); const plan = demoPlan(profile); store.setPlan(plan); return plan; }
    const { data } = await api.post("/diet/plans", profile);
    const saved = data.data;
    const plan: DietPlan = { id: saved.id, version: saved.version, duration: saved.duration, days: saved.planData?.days || [], createdAt: saved.createdAt };
    store.setPlan(plan); return plan;
  }
};
