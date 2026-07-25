const ACCESS_KEY = "access_token";
const REFRESH_KEY = "refresh_token";
const ROLE_KEY = "user_role";
const USERNAME_KEY = "username";

export type Role = "manager" | "donor" | "refugee";

export type Session = {
  access: string;
  refresh: string;
  role: Role;
  username?: string;
};

export function saveSession({ access, refresh, role, username }: Session) {
  localStorage.setItem(ACCESS_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
  localStorage.setItem(ROLE_KEY, role);
  if (username) localStorage.setItem(USERNAME_KEY, username);
  window.dispatchEvent(new Event("storage"));
}

export function clearSession() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(ROLE_KEY);
  localStorage.removeItem(USERNAME_KEY);
  window.dispatchEvent(new Event("storage"));
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function getRole(): Role | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ROLE_KEY) as Role | null;
}

export function getUsername(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USERNAME_KEY);
}

export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

export function dashboardPathForRole(role?: string | null): string {
  switch (role) {
    case "manager":
      return "/dashboard/manager";
    case "donor":
      return "/dashboard/donor";
    case "refugee":
      return "/dashboard/refugee";
    default:
      return "/dashboard";
  }
}
