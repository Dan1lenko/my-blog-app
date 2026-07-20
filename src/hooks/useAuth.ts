"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export function useAuth() {
  const store = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!store.isHydrated) {
      store.hydrate();
    }
  }, [store]);

  const loginAndRedirect = (email: string, password: string): string | null => {
    const error = store.login(email, password);
    if (!error) {
      router.push("/blogs");
    }
    return error;
  };

  const registerAndRedirect = (
    email: string,
    password: string
  ): string | null => {
    const error = store.register(email, password);
    if (!error) {
      router.push("/login");
    }
    return error;
  };

  const logoutAndRedirect = () => {
    store.logout();
    router.push("/login");
  };

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isHydrated: store.isHydrated,
    loginAndRedirect,
    registerAndRedirect,
    logoutAndRedirect,
  };
}
