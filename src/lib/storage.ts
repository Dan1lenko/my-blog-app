import type { User } from "@/types/user";
import type { SessionUser } from "@/types/user";
import type { Blog } from "@/types/blog";

const STORAGE_KEYS = {
  USERS: "inkwell_users",
  BLOGS: "inkwell_blogs",
  SESSION: "inkwell_session",
} as const;

// ──────────────────────────────────────────────
// Users (localStorage)
// ──────────────────────────────────────────────

export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as User[];
  } catch {
    return [];
  }
}

export function saveUser(user: User): void {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function findUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email === email);
}

// ──────────────────────────────────────────────
// Blogs (localStorage)
// ──────────────────────────────────────────────

export function getBlogs(): Blog[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.BLOGS);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Blog[];
  } catch {
    return [];
  }
}

export function saveBlogs(blogs: Blog[]): void {
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(blogs));
}

// ──────────────────────────────────────────────
// Session (sessionStorage)
// ──────────────────────────────────────────────

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function setSession(user: SessionUser): void {
  sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
}

export function clearSession(): void {
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
}
