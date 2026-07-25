"use client";

import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { donationsAPI } from "@/lib/api";
import { FiCheckCircle, FiClock } from "react-icons/fi";

type Donation = {
  id: number;
  name: string;
  amount: string;
  currency: string;
  camp: string;
  note: string;
  status: string;
  created_at: string;
};

export default function DonorHistoryPage() {
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setDonations(await donationsAPI.getAll());
      } catch {
        setError("تعذر تحميل سجل التبرعات");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة المتبرع</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">سجل التبرعات</h1>
        <p className="mt-3 text-[var(--body-green)]">جميع التبرعات المرتبطة بحسابك.</p>
      </div>

      {error && <div className="glass-card p-6 text-center text-red-600">{error}</div>}

      {!error && donations.length === 0 ? (
        <div className="glass-card p-6 text-center text-[var(--body-green)]">لا توجد تبرعات مسجلة بعد.</div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[rgba(17,122,58,0.08)] text-right">
              <thead className="bg-[rgba(23,163,74,0.04)]">
                <tr>
                  <th className="px-4 py-3 text-sm font-bold text-[var(--heading-green)]">المخيم</th>
                  <th className="px-4 py-3 text-sm font-bold text-[var(--heading-green)]">المبلغ</th>
                  <th className="px-4 py-3 text-sm font-bold text-[var(--heading-green)]">التاريخ</th>
                  <th className="px-4 py-3 text-sm font-bold text-[var(--heading-green)]">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(17,122,58,0.06)] bg-white/70">
                {donations.map((donation) => (
                  <tr key={donation.id}>
                    <td className="px-4 py-4 font-medium text-[var(--text-strong)]">{donation.camp || "عام"}</td>
                    <td className="px-4 py-4 text-[var(--body-green)]">
                      {donation.amount} {donation.currency}
                    </td>
                    <td className="px-4 py-4 text-[var(--body-green)]">
                      {new Date(donation.created_at).toLocaleDateString("ar")}
                    </td>
                    <td className="px-4 py-4">
                      {donation.status === "processed" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(23,163,74,0.1)] px-3 py-1 text-xs font-semibold text-[var(--heading-green)]">
                          <FiCheckCircle /> تمت المعالجة
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
                          <FiClock /> قيد الانتظار
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
