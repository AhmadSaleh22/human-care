import { getAccessToken } from "./auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

const QUEUE_KEY = "offline_ops_v1";

type Op = {
  id: string;
  type: string;
  payload: any;
  createdAt: number;
};

function readQueue(): Op[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: Op[]) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function enqueueOperation(type: string, payload: any) {
  const queue = readQueue();
  const op: Op = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, type, payload, createdAt: Date.now() };
  queue.push(op);
  writeQueue(queue);
  // attempt a best-effort flush
  tryFlush();
  return op.id;
}

export function getQueue() {
  return readQueue();
}

export function clearQueue() {
  writeQueue([]);
}

export async function tryFlush() {
  if (!navigator.onLine) return;
  const queue = readQueue();
  if (!queue.length) return;

  const remaining: Op[] = [];

  for (const op of queue) {
    try {
      // best-effort generic POST to API
      const endpoint = mapTypeToEndpoint(op.type);
      if (!endpoint) {
        // unknown type, keep in queue
        remaining.push(op);
        continue;
      }

      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const token = getAccessToken();
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers,
        body: JSON.stringify(op.payload),
      });

      if (!res.ok) {
        remaining.push(op);
      }
    } catch (err) {
      remaining.push(op);
    }
  }

  writeQueue(remaining);
}

function mapTypeToEndpoint(type: string) {
  switch (type) {
    case "donation":
      return "/donations/";
    case "register_refugee":
      return "/refugees/register/";
    case "register_donor":
      return "/donors/register/";
    case "request":
      return "/requests/";
    default:
      return null;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    // fire and forget
    try {
      tryFlush();
    } catch {}
  });
}
