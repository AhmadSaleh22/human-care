"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import { dashboardPathForRole, getRole, getUsername } from "@/lib/auth";
import { FiArrowLeft, FiHeart, FiLayout, FiShield } from "react-icons/fi";

const ROLE_LABEL: Record<string, string> = {
  manager: "مدير",
  donor: "متبرع",
  refugee: "لاجئ",
};

const ROLE_ICON: Record<string, React.ReactNode> = {
  manager: <FiLayout />,
  donor: <FiHeart />,
  refugee: <FiShield />,
};

export default function DashboardIndexPage() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    setRole(getRole());
    setUsername(getUsername());
  }, []);

  return (
    <div className="glass-card soft-lift p-6 md:p-8">
      <span className="section-kicker">لوحة التحكم</span>
      <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">
        مرحبًا {username ?? ""} 👋
      </h1>
      <p className="mt-3 text-[var(--body-green)]">
        أنت مسجل الدخول بدور <span className="font-bold text-[var(--heading-green)]">{role ? ROLE_LABEL[role] : ""}</span>.
        انتقل إلى لوحتك الخاصة للمتابعة.
      </p>

      {role && (
        <div className="mt-6">
          <Button variant="primary" onClick={() => router.push(dashboardPathForRole(role))}>
            {ROLE_ICON[role]}
            الانتقال إلى لوحتي
            <FiArrowLeft />
          </Button>
        </div>
      )}
    </div>
  );
}
