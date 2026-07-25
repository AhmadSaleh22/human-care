"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { requestsAPI } from "@/lib/api";
import { FiClipboard, FiDroplet, FiPlusCircle } from "react-icons/fi";

type AssistanceRequest = { id: number; status: string };

export default function RefugeeOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<AssistanceRequest[]>([]);

  useEffect(() => {
    (async () => {
      try {
        setRequests(await requestsAPI.getAll());
      } catch {
        // keep empty
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;

  const pending = requests.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة اللاجئ</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">نظرة عامة</h1>
        <p className="mt-3 text-[var(--body-green)]">تابع طلبات المساعدة الخاصة بك من هنا.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="feature-card p-5">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
            <FiClipboard />
          </div>
          <div className="mt-3 text-3xl font-black text-[var(--heading-green)]">{requests.length}</div>
          <div className="mt-1 text-sm text-[var(--body-green)]">إجمالي الطلبات</div>
        </div>
        <div className="feature-card p-5">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
            <FiDroplet />
          </div>
          <div className="mt-3 text-3xl font-black text-[var(--heading-green)]">{pending}</div>
          <div className="mt-1 text-sm text-[var(--body-green)]">قيد الانتظار</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/refugee/request" className="feature-card soft-lift flex items-center gap-3 p-5">
          <FiPlusCircle className="text-[var(--action-green)]" /> طلب مساعدة جديد
        </Link>
        <Link href="/dashboard/refugee/status" className="feature-card soft-lift flex items-center gap-3 p-5">
          <FiDroplet className="text-[var(--action-green)]" /> حالة الطلبات
        </Link>
      </div>
    </div>
  );
}
