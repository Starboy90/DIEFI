import { api } from "./api";
import type { AuthResponse, User } from "@/types";
import type { LoginInput, RegisterInput } from "@/schemas/auth.schema";
const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
function saveSession(data: AuthResponse) {
  localStorage.setItem("diefi.accessToken", data.accessToken);
  localStorage.setItem("diefi.user", JSON.stringify(data.user));
  return data.user;
}
export const authService = {
  async login(input: LoginInput): Promise<User> {
    if (isDemo) {
      const user: User = { id: "demo-user", name: input.email.split("@")[0] || "DIEFI Member", email: input.email };
      return saveSession({ user, accessToken: "diefi-demo-access" });
    }
    const response = await api.post<{ success: boolean; data: AuthResponse }>("/auth/login", input);
    return saveSession(response.data.data);
  },
  async register(input: RegisterInput): Promise<User> {
    if (isDemo) {
      const user: User = { id: crypto.randomUUID(), name: input.name, email: input.email };
      return saveSession({ user, accessToken: "diefi-demo-access" });
    }
    const response = await api.post<{ success: boolean; data: AuthResponse }>("/auth/register", { name: input.name, email: input.email, password: input.password });
    return saveSession(response.data.data);
  },
  currentUser(): User | null {
    try { const raw = localStorage.getItem("diefi.user"); return raw ? JSON.parse(raw) as User : null; } catch { return null; }
  },
  hasSession(): boolean { return Boolean(localStorage.getItem("diefi.accessToken")); },
  async logout() {
    if (!isDemo && localStorage.getItem("diefi.accessToken")) {
      try { await api.post("/auth/logout"); } catch { /* clear local session even if API is offline */ }
    }
    localStorage.removeItem("diefi.accessToken");
    localStorage.removeItem("diefi.user");
    localStorage.removeItem("diefi.chatSession");
  }
};
