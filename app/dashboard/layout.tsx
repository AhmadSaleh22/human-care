"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { dashboardPathForRole, getRole, isAuthenticated } from "@/lib/auth";

const SECTION_ROLE: Record<string, string> = {
  manager: "manager",
  donor: "donor",
  refugee: "refugee",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
      return;
    }

    const role = getRole();
    const segment = pathname.split("/")[2];
    const requiredRole = segment ? SECTION_ROLE[segment] : undefined;

    if (requiredRole && role !== requiredRole) {
      router.replace(dashboardPathForRole(role));
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return <LoadingSpinner fullScreen />;
  }

  return <DashboardShell>{children}</DashboardShell>;
}
