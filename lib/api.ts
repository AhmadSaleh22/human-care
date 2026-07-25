import { clearSession, getAccessToken, getRefreshToken } from "./auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface FetchOptions extends RequestInit {
  token?: string;
}

async function refreshAccessToken(): Promise<boolean> {
  const refresh = getRefreshToken();
  if (!refresh) return false;
  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    localStorage.setItem("access_token", data.access);
    return true;
  } catch {
    return false;
  }
}

async function fetchAPI<T>(endpoint: string, options: FetchOptions = {}, allowRetry = true): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  const token = options.token || getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    cache: "no-store",
    ...options,
    headers,
  });

  if (response.status === 401 && allowRetry && !options.token && getRefreshToken()) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return fetchAPI<T>(endpoint, options, false);
    }
    clearSession();
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || error.detail || `API Error: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

// Refugees API
export const refugeesAPI = {
  getAll: () => fetchAPI<any[]>("/refugees/"),
  getById: (id: number) => fetchAPI<any>(`/refugees/${id}/`),
  create: (data: any) => fetchAPI("/refugees/register/", { method: "POST", body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/refugees/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/refugees/${id}/`, { method: "DELETE" }),
  search: (query: string) => fetchAPI(`/refugees/search/?q=${query}`),
};

// Resources API
export const resourcesAPI = {
  getAll: () => fetchAPI<any[]>("/resources/"),
  getById: (id: number) => fetchAPI<any>(`/resources/${id}/`),
  updateQuantity: (id: number, quantity: number) =>
    fetchAPI(`/resources/${id}/`, { method: "PATCH", body: JSON.stringify({ quantity }) }),
  allocate: (resourceId: number, campId: number, quantity: number) =>
    fetchAPI("/resources/allocate/", { method: "POST", body: JSON.stringify({ resource_id: resourceId, camp_id: campId, quantity }) }),
};

// Donations API
export const donationsAPI = {
  getAll: () => fetchAPI<any[]>("/donations/"),
  create: (data: any) => fetchAPI("/donations/", { method: "POST", body: JSON.stringify(data) }),
  process: (data: any) => fetchAPI("/donations/process/", { method: "POST", body: JSON.stringify(data) }),
};

// Auth API
export const authAPI = {
  login: (username: string, password: string) =>
    fetchAPI<{ access: string; refresh: string; user: any }>("/auth/login/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  register: (userData: any) =>
    fetchAPI<{ access: string; refresh: string; user: any }>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(userData),
    }),
  refresh: (refresh: string) =>
    fetchAPI("/auth/refresh/", { method: "POST", body: JSON.stringify({ refresh }) }),
  me: () => fetchAPI<any>("/auth/me/"),
};

// Camps API
export const campsAPI = {
  getAll: () => fetchAPI<any[]>("/camps/"),
  getById: (id: number | string) => fetchAPI<any>(`/camps/${id}/`),
};

// Donors API
export const donorsAPI = {
  register: (data: any) => fetchAPI("/donors/register/", { method: "POST", body: JSON.stringify(data) }),
};

// Assistance requests API
export const requestsAPI = {
  getAll: () => fetchAPI<any[]>("/requests/"),
  create: (data: any) => fetchAPI("/requests/", { method: "POST", body: JSON.stringify(data) }),
  updateStatus: (id: number, status: string) =>
    fetchAPI(`/requests/${id}/`, { method: "PATCH", body: JSON.stringify({ status }) }),
};