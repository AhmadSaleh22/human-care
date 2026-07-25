"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  FiActivity,
  FiBarChart2,
  FiClipboard,
  FiDroplet,
  FiGift,
  FiHeart,
  FiHome,
  FiLayout,
  FiPackage,
  FiPlusCircle,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import LocalQueuePanel from "./LocalQueuePanel";

const dashboardGroups = [
  {
    key: "manager",
    label: "لوحة المدير",
    href: "/dashboard/manager",
    icon: <FiLayout />,
    links: [
      { href: "/dashboard/manager", label: "نظرة عامة", icon: <FiHome /> },
      { href: "/dashboard/manager/refugees", label: "اللاجئون", icon: <FiUsers /> },
      { href: "/dashboard/manager/resources", label: "الموارد", icon: <FiPackage /> },
    ],
  },
  {
    key: "donor",
    label: "لوحة المتبرع",
    href: "/dashboard/donor",
    icon: <FiHeart />,
    links: [
      { href: "/dashboard/donor", label: "نظرة عامة", icon: <FiHome /> },
      { href: "/dashboard/donor/donate", label: "تبرع جديد", icon: <FiGift /> },
      { href: "/dashboard/donor/history", label: "سجل التبرعات", icon: <FiClipboard /> },
    ],
  },
  {
    key: "refugee",
    label: "لوحة اللاجئ",
    href: "/dashboard/refugee",
    icon: <FiShield />,
    links: [
      { href: "/dashboard/refugee", label: "نظرة عامة", icon: <FiHome /> },
      { href: "/dashboard/refugee/request", label: "طلب مساعدة", icon: <FiPlusCircle /> },
      { href: "/dashboard/refugee/status", label: "حالة الطلبات", icon: <FiDroplet /> },
    ],
  },
];

const quickLinks = [
  { href: "/dashboard", label: "اختيار الدور", icon: <FiBarChart2 /> },
  { href: "/", label: "العودة للرئيسية", icon: <FiHome /> },
  { href: "/login", label: "تسجيل الدخول", icon: <FiActivity /> },
];

const dashboardIndexLinks = [
  { href: "/dashboard", label: "لوحة التحكم", icon: <FiBarChart2 /> },
  { href: "/dashboard/manager", label: "لوحة المدير", icon: <FiLayout /> },
  { href: "/dashboard/donor", label: "لوحة المتبرع", icon: <FiHeart /> },
  { href: "/dashboard/refugee", label: "لوحة اللاجئ", icon: <FiShield /> },
];

function resolveGroup(pathname: string) {
  if (pathname === "/dashboard") {
    return {
      key: "dashboard",
      label: "لوحة التحكم",
      href: "/dashboard",
      icon: <FiBarChart2 />,
      links: dashboardIndexLinks,
    };
  }

  return dashboardGroups.find((group) => pathname.startsWith(group.href)) ?? dashboardGroups[0];
}

interface DashboardShellProps {
  children: ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const currentGroup = resolveGroup(pathname);

  return (
    <div className="page-shell min-h-[calc(100vh-5rem)] px-4 py-6 md:py-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="glass-card soft-lift sticky top-24 h-fit rounded-[1.75rem] p-5 md:p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(23,163,74,0.12)] text-xl text-[var(--action-green)]">
              {currentGroup.icon}
            </div>
            <div>
              <p className="text-sm text-[var(--body-green)]">مساحة العمل</p>
              <h2 className="text-xl font-black text-[var(--text-strong)]">{currentGroup.label}</h2>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            {currentGroup.links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[rgba(23,163,74,0.12)] text-[var(--heading-green)] shadow-sm"
                      : "text-[var(--text-strong)]/80 hover:bg-white/70 hover:text-[var(--heading-green)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[var(--action-green)]">{link.icon}</span>
                    {link.label}
                  </span>
                  <span className="text-xs text-[var(--body-green)]">→</span>
                </Link>
              );
            })}
          </nav>

          <div className="premium-divider my-5" />

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--body-green)]">روابط سريعة</p>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-strong)]/80 transition-all hover:bg-white/70 hover:text-[var(--heading-green)]"
                >
                  <span className="text-[var(--action-green)]">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <LocalQueuePanel />
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
