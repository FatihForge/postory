export interface PostoryUser {
  name: string;
  email: string;
  initials: string;
}

const STORAGE_KEY = "postory_user";
const AUTH_EVENT = "postory-auth-change";

let cachedRaw: string | null = null;
let cachedUser: PostoryUser | null = null;

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getStoredUserSnapshot(): PostoryUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedUser;
    cachedRaw = raw;
    cachedUser = raw ? (JSON.parse(raw) as PostoryUser) : null;
    return cachedUser;
  } catch {
    return null;
  }
}

export function getServerUserSnapshot(): PostoryUser | null {
  return null;
}

export function saveStoredUser(user: PostoryUser): void {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(user);
  cachedRaw = serialized;
  cachedUser = user;
  window.localStorage.setItem(STORAGE_KEY, serialized);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearStoredUser(): void {
  if (typeof window === "undefined") return;
  cachedRaw = null;
  cachedUser = null;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function subscribeAuthChange(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(AUTH_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(AUTH_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
