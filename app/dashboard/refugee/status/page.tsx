"use client";

import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { requestsAPI } from "@/lib/api";
import { FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";

type AssistanceRequest = {
  id: number;
  item: string;
  description: string;
  status: "pending" | "approved" | "rejected" | "fulfilled";
  created_at: string;
};

const STATUS_MAP: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
  pending: { label: "قيد الانتظار", className: "bg-yellow-50 text-yellow-700", icon: <FiClock /> },
  approved: { label: "تمت الموافقة", className: "bg-[rgba(23,163,74,0.1)] text-[var(--heading-green)]", icon: <FiCheckCircle /> },
  fulfilled: { label: "تم التنفيذ", className: "bg-[rgba(23,163,74,0.1)] text-[var(--heading-green)]", icon: <FiCheckCircle /> },
  rejected: { label: "مرفوض", className: "bg-red-50 text-red-600", icon: <FiXCircle /> },
};

export default function RefugeeStatusPage() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<AssistanceRequest[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setRequests(await requestsAPI.getAll());
      } catch {
        setError("تعذر تحميل حالة الطلبات");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة اللاجئ</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">حالة الطلبات</h1>
        <p className="mt-3 text-[var(--body-green)]">تابع حالة جميع طلبات المساعدة التي أرسلتها.</p>
      </div>

      {error && <div className="glass-card p-6 text-center text-red-600">{error}</div>}

      {!error && requests.length === 0 ? (
        <div className="glass-card p-6 text-center text-[var(--body-green)]">لم ترسل أي طلبات بعد.</div>
      ) : (
        <div className="grid gap-4">
          {requests.map((request) => {
            const meta = STATUS_MAP[request.status] ?? STATUS_MAP.pending;
            return (
              <div key={request.id} className="feature-card flex items-center justify-between p-5">
                <div>
                  <h3 className="font-bold text-[var(--text-strong)]">{request.item}</h3>
                  {request.description && <p className="mt-1 text-sm text-[var(--body-green)]">{request.description}</p>}
                  <p className="mt-1 text-xs text-[var(--body-green)]/70">
                    {new Date(request.created_at).toLocaleDateString("ar")}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${meta.className}`}>
                  {meta.icon} {meta.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
