import type { AuthResponse } from "./types";

const KEY = "auction_user";

export function getUser(): AuthResponse | null {
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as AuthResponse) : null;
}

export function setUser(user: AuthResponse) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(KEY);
}