const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface FetchOptions extends RequestInit {
  token?: string;
}

async function fetchAPI<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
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
    fetchAPI("/auth/login/", { method: "POST", body: JSON.stringify({ username, password }) }),
  register: (userData: any) =>
    fetchAPI("/auth/register/", { method: "POST", body: JSON.stringify(userData) }),
  refresh: (refresh: string) =>
    fetchAPI("/auth/refresh/", { method: "POST", body: JSON.stringify({ refresh }) }),
};