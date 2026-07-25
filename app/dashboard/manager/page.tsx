"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { campsAPI, donationsAPI, refugeesAPI, resourcesAPI } from "@/lib/api";
import { FiGift, FiMapPin, FiPackage, FiUsers } from "react-icons/fi";

export default function ManagerOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ refugees: 0, resources: 0, camps: 0, pendingDonations: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [refugees, resources, camps, donations] = await Promise.all([
          refugeesAPI.getAll(),
          resourcesAPI.getAll(),
          campsAPI.getAll(),
          donationsAPI.getAll(),
        ]);
        setStats({
          refugees: refugees.length,
          resources: resources.length,
          camps: camps.length,
          pendingDonations: donations.filter((d: any) => d.status === "pending").length,
        });
      } catch {
        // keep zeroed stats on failure
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: "اللاجئون المسجلون", value: stats.refugees, icon: <FiUsers />, href: "/dashboard/manager/refugees" },
    { label: "الموارد المتاحة", value: stats.resources, icon: <FiPackage />, href: "/dashboard/manager/resources" },
    { label: "المخيمات", value: stats.camps, icon: <FiMapPin />, href: "/camps" },
    { label: "تبرعات بانتظار المعالجة", value: stats.pendingDonations, icon: <FiGift />, href: "/dashboard/manager/refugees" },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة المدير</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">نظرة عامة</h1>
        <p className="mt-3 text-[var(--body-green)]">ملخص سريع عن اللاجئين والموارد والمخيمات والتبرعات.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="feature-card soft-lift p-5">
            <div className="flex items-center justify-between">
              <div className="text-3xl font-black text-[var(--heading-green)]">{card.value}</div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
                {card.icon}
              </div>
            </div>
            <div className="mt-2 text-sm text-[var(--body-green)]">{card.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
