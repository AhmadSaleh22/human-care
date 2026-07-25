"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { donationsAPI } from "@/lib/api";
import { FiClipboard, FiGift, FiHeart } from "react-icons/fi";

type Donation = { id: number; amount: string; currency: string; status: string };

export default function DonorOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState<Donation[]>([]);

  useEffect(() => {
    (async () => {
      try {
        setDonations(await donationsAPI.getAll());
      } catch {
        // keep empty
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;

  const totalByCurrency = donations.reduce<Record<string, number>>((acc, d) => {
    const amount = Number(d.amount) || 0;
    acc[d.currency] = (acc[d.currency] ?? 0) + amount;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة المتبرع</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">نظرة عامة</h1>
        <p className="mt-3 text-[var(--body-green)]">ملخص تبرعاتك حتى الآن.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="feature-card p-5">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
            <FiGift />
          </div>
          <div className="mt-3 text-3xl font-black text-[var(--heading-green)]">{donations.length}</div>
          <div className="mt-1 text-sm text-[var(--body-green)]">إجمالي التبرعات</div>
        </div>
        {Object.entries(totalByCurrency).map(([currency, total]) => (
          <div key={currency} className="feature-card p-5">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
              <FiHeart />
            </div>
            <div className="mt-3 text-3xl font-black text-[var(--heading-green)]">
              {total} <span className="text-base">{currency}</span>
            </div>
            <div className="mt-1 text-sm text-[var(--body-green)]">إجمالي المبلغ ({currency})</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/donor/donate" className="feature-card soft-lift flex items-center gap-3 p-5">
          <FiGift className="text-[var(--action-green)]" /> تبرع جديد
        </Link>
        <Link href="/dashboard/donor/history" className="feature-card soft-lift flex items-center gap-3 p-5">
          <FiClipboard className="text-[var(--action-green)]" /> سجل التبرعات
        </Link>
      </div>
    </div>
  );
}
