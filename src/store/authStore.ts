import { create } from "zustand";
import type { SessionUser } from "@/types/user";
import {
  getSession,
  setSession,
  clearSession,
  findUserByEmail,
  saveUser,
} from "@/lib/storage";

interface AuthState {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
}

interface AuthActions {
  hydrate: () => void;
  login: (email: string, password: string) => string | null;
  register: (email: string, password: string) => string | null;
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isHydrated: false,

  hydrate: () => {
    const session = getSession();
    set({
      user: session,
      isAuthenticated: session !== null,
      isHydrated: true,
    });
  },

  login: (email: string, password: string): string | null => {
    const user = findUserByEmail(email);

    if (!user) {
      return "No account found with this email";
    }

    if (user.password !== password) {
      return "Incorrect password";
    }

    const sessionUser: SessionUser = { email: user.email };
    setSession(sessionUser);
    set({ user: sessionUser, isAuthenticated: true });
    return null;
  },

  register: (email: string, password: string): string | null => {
    const existing = findUserByEmail(email);

    if (existing) {
      return "An account with this email already exists";
    }

    saveUser({ email, password });
    return null;
  },

  logout: () => {
    clearSession();
    set({ user: null, isAuthenticated: false });
  },
}));
