import { api } from "./api";
import type { ChatMessage } from "@/types";
import { store } from "@/lib/storage";
const demo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
export const chatService = {
  async send(content: string): Promise<ChatMessage[]> {
    const history = store.messages();
    const user: ChatMessage = { id: crypto.randomUUID(), role: "user", content, createdAt: new Date().toISOString() };
    if (!demo) {
      let sessionId = localStorage.getItem("diefi.chatSession");
      if (!sessionId) {
        const created = await api.post("/chat/sessions", { title: "DIEFI nutrition chat" });
        sessionId = created.data.data.id as string;
        localStorage.setItem("diefi.chatSession", sessionId);
      }
      const { data } = await api.post(`/chat/sessions/${sessionId}/messages`, { content });
      const result = [...history, user, data.data.assistantMessage as ChatMessage]; store.setMessages(result); return result;
    }
    const profile = store.profile(); const plan = store.plan();
    const reply = !profile ? "Add your diet profile first and I can use it as context for meal suggestions." : `I’m using your saved context: ${profile.goal.toLowerCase().replaceAll("_", " ")}, ${profile.dietType.toLowerCase().replaceAll("_", " ")} and ${profile.currentWeightKg} kg. ${plan ? `Your active plan is ${plan.duration.toLowerCase()}.` : "You have not generated a plan yet."} For a practical adjustment, tell me which meal or routine you want to work on. This is general demo guidance, not medical advice.`;
    const result = [...history, user, { id: crypto.randomUUID(), role: "assistant" as const, content: reply, createdAt: new Date().toISOString() }];
    await new Promise(r => setTimeout(r, 500)); store.setMessages(result); return result;
  }
};
