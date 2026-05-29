import { defineStore } from "pinia";
import type { AuthUser } from "../api/auth.api";

type State = {
  token: string | null;
  user: AuthUser | null;
};

export const useAuthStore = defineStore("auth", {
  state: (): State => ({
    token: localStorage.getItem("token"),
    user: localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user") as string)
      : null
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token && state.user),
    isAdmin: (state) => state.user?.role === "ADMIN"
  },

  actions: {
    setAuth(token: string, user: AuthUser) {
      this.token = token;
      this.user = user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    },

    logout() {
      this.token = null;
      this.user = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
});