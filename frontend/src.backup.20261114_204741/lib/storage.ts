import type { ChatMessage, DietPlan, DietProfile, ShoppingItem } from "@/types";
const read = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try { const raw = localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; }
};
const write = (key: string, value: unknown) => { if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(value)); };
export const store = {
  profile: () => read<DietProfile | null>("diefi.profile", null),
  setProfile: (v: DietProfile) => write("diefi.profile", v),
  plan: () => read<DietPlan | null>("diefi.plan", null),
  setPlan: (v: DietPlan) => write("diefi.plan", v),
  messages: () => read<ChatMessage[]>("diefi.messages", []),
  setMessages: (v: ChatMessage[]) => write("diefi.messages", v),
  shopping: () => read<ShoppingItem[]>("diefi.shopping", []),
  setShopping: (v: ShoppingItem[]) => write("diefi.shopping", v),
  clearAppData: () => { ["diefi.profile", "diefi.plan", "diefi.messages", "diefi.shopping"].forEach(k => localStorage.removeItem(k)); }
};
