"use client";

export const ADMIN_EMAIL = "admin@pousadapraiadofortecf.com.br";
export const ADMIN_PASSWORD = "admin123";
export const ADMIN_TOKEN_KEY = "ppf-admin-token";
export const ADMIN_USER_KEY = "ppf-admin-user";

const TOKEN_TTL_HOURS = 8;

export type AdminSession = {
  email: string;
  issuedAt: number;
};

function setCookie(name: string, value: string, maxAgeSeconds: number) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}

function clearCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0`;
}

export function login(email: string, password: string): {
  ok: boolean;
  error?: string;
} {
  if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return { ok: false, error: "E-mail ou senha incorretos." };
  }
  const session: AdminSession = { email, issuedAt: Date.now() };
  const token = btoa(JSON.stringify(session));
  try {
    window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
    window.localStorage.setItem(ADMIN_USER_KEY, email);
  } catch {
    // ignore — fall back to cookie only
  }
  setCookie(ADMIN_TOKEN_KEY, token, TOKEN_TTL_HOURS * 60 * 60);
  return { ok: true };
}

export function logout() {
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    window.localStorage.removeItem(ADMIN_USER_KEY);
  } catch {}
  clearCookie(ADMIN_TOKEN_KEY);
}

export function getSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const token = window.localStorage.getItem(ADMIN_TOKEN_KEY);
    if (!token) return null;
    const session = JSON.parse(atob(token)) as AdminSession;
    const ageMs = Date.now() - session.issuedAt;
    if (ageMs > TOKEN_TTL_HOURS * 60 * 60 * 1000) {
      logout();
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return !!getSession();
}
