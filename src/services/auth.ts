
const STORAGE_KEY = "cn_auth_user";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface AuthUser {
  email: string;
  loginAt: string;
}

export type LoginResult =
  | { success: true; user: AuthUser }
  | { success: false; message: string };

export function isValidEmail(email: unknown): boolean {
  return EMAIL_PATTERN.test(String(email || "").trim());
}

export function login(email: string, password: string): LoginResult {
  if (!isValidEmail(email)) {
    return { success: false, message: "รูปแบบอีเมลไม่ถูกต้อง" };
  }
  if (!password || password.length < 6) {
    return { success: false, message: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร" };
  }

  const user: AuthUser = {
    email: email.trim().toLowerCase(),
    loginAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return { success: true, user };
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCurrentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}
