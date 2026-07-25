"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "@/components/common/Button";
import { authAPI } from "@/lib/api";
import { dashboardPathForRole, saveSession } from "@/lib/auth";
import { FiLock, FiLogIn, FiShield, FiUser, FiUsers } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const data = await authAPI.login(form.username, form.password);
      saveSession({
        access: data.access,
        refresh: data.refresh,
        role: data.user.role,
        username: data.user.username,
      });
      router.push(dashboardPathForRole(data.user.role));
    } catch {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <aside className="hero-panel reveal overflow-hidden rounded-[2rem] p-6 text-white md:p-8">
          <span className="floating-chip">
            <FiShield />
            تسجيل الدخول
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight">مرحبًا بعودتك إلى HumanityCare.</h1>
          <p className="mt-4 max-w-xl leading-8 text-white/80">
            سجّل الدخول للوصول إلى لوحتك الخاصة: مدير، متبرع، أو لاجئ.
          </p>
          <div className="mt-8 grid gap-4">
            <div className="soft-lift rounded-[1.4rem] bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <FiUsers />
                جميع الأدوار
              </div>
              <p className="mt-2 text-sm leading-7 text-white/75">مدخل واحد لكل المستخدمين، ثم توجيه تلقائي للوحة المناسبة.</p>
            </div>
          </div>
        </aside>

        <form className="space-y-6 reveal-delay-1" onSubmit={handleSubmit}>
          <div>
            <span className="section-kicker">دخول</span>
            <h1 className="mt-3 text-4xl font-black text-[var(--text-strong)]">تسجيل الدخول</h1>
            <p className="mt-3 text-[var(--body-green)]">أدخل بيانات حسابك للمتابعة.</p>
          </div>

          <div className="glass-card soft-lift p-6 md:p-8">
            <div className="grid gap-4">
              <div className="relative">
                <FiUser className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className="input-field pr-11"
                  placeholder="اسم المستخدم"
                  required
                />
              </div>
              <div className="relative">
                <FiLock className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="input-field pr-11"
                  placeholder="كلمة المرور"
                  required
                />
              </div>
            </div>

            {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

            <div className="mt-6 premium-divider" />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary" isLoading={isLoading}>
                <FiLogIn />
                دخول
              </Button>
              <Link href="/register" className="text-sm font-semibold text-[var(--heading-green)]">
                ليس لديك حساب؟ سجّل الآن
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
