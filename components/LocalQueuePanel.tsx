"use client";

import React, { useEffect, useState } from "react";
import { getQueue, clearQueue, tryFlush } from "@/lib/offlineQueue";
import { FiTrash2, FiRefreshCw } from "react-icons/fi";

type Op = {
  id: string;
  type: string;
  payload: any;
  createdAt: number;
};

export default function LocalQueuePanel() {
  const [queue, setQueue] = useState<Op[]>([]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setQueue(getQueue());
    const onStorage = () => setQueue(getQueue());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleFlush = async () => {
    setRunning(true);
    try {
      await tryFlush();
      setQueue(getQueue());
    } catch {}
    setRunning(false);
  };

  const handleClear = () => {
    clearQueue();
    setQueue([]);
  };

  return (
    <div className="rounded-2xl border border-white/6 bg-gradient-to-b from-white/3 to-white/2 p-3 text-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--body-green)]">الطابور المحلي</p>
          <p className="text-sm text-[var(--text-strong)]/90">{queue.length} عملية معلّقة</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleFlush}
            disabled={running || queue.length === 0}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--action-green)]/10 px-3 py-1 text-xs text-[var(--heading-green)] disabled:opacity-40"
          >
            <FiRefreshCw />
            مزامنة الآن
          </button>
          <button
            onClick={handleClear}
            disabled={queue.length === 0}
            className="inline-flex items-center gap-2 rounded-md bg-red-600/5 px-3 py-1 text-xs text-red-400 disabled:opacity-40"
          >
            <FiTrash2 />
            مسح
          </button>
        </div>
      </div>

      <div className="mt-3 max-h-40 overflow-auto">
        {queue.length === 0 ? (
          <p className="text-xs text-[var(--body-green)]/80">لا توجد عمليات في الطابور.</p>
        ) : (
          <ul className="space-y-2">
            {queue.slice().reverse().map((op) => (
              <li key={op.id} className="rounded-lg border border-white/4 bg-white/2 p-2 text-[var(--text-strong)]">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold">{op.type}</div>
                  <div className="text-[10px] text-[var(--body-green)]">{new Date(op.createdAt).toLocaleString()}</div>
                </div>
                <div className="mt-2 text-[11px] break-words text-[var(--text-strong)]/80">
                  {typeof op.payload === "object" ? <pre className="whitespace-pre-wrap">{JSON.stringify(op.payload, null, 0)}</pre> : String(op.payload)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
