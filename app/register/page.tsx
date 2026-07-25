"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "@/components/common/Button";
import { authAPI } from "@/lib/api";
import { dashboardPathForRole, saveSession } from "@/lib/auth";
import {
  FiHeart,
  FiLock,
  FiMail,
  FiMapPin,
  FiShield,
  FiUser,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";

type RoleOption = {
  value: "manager" | "donor" | "refugee";
  label: string;
  description: string;
  icon: React.ReactNode;
};

const ROLE_OPTIONS: RoleOption[] = [
  { value: "donor", label: "متبرع", description: "أرغب بالتبرع ومتابعة سجل تبرعاتي", icon: <FiHeart /> },
  { value: "refugee", label: "لاجئ", description: "أرغب بتسجيل بياناتي وتقديم طلبات مساعدة", icon: <FiShield /> },
  { value: "manager", label: "مدير", description: "أدير المخيمات والموارد والتبرعات", icon: <FiUsers /> },
];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<RoleOption["value"]>("donor");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "male",
    camp_location: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const payload: Record<string, unknown> = {
        username: form.username,
        email: form.email,
        password: form.password,
        role,
      };
      if (role === "donor") {
        payload.phone = form.phone;
      }
      if (role === "refugee") {
        payload.age = Number(form.age);
        payload.gender = form.gender;
        payload.camp_location = form.camp_location;
      }

      const data = await authAPI.register(payload);
      saveSession({
        access: data.access,
        refresh: data.refresh,
        role: data.user.role,
        username: data.user.username,
      });
      router.push(dashboardPathForRole(data.user.role));
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إتمام التسجيل، حاول مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <aside className="hero-panel reveal overflow-hidden rounded-[2rem] p-6 text-white md:p-8">
          <span className="floating-chip">
            <FiUserPlus />
            التسجيل الموحد
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight">انضم إلى HumanityCare بخطوة واحدة.</h1>
          <p className="mt-4 max-w-xl leading-8 text-white/80">
            اختر دورك، أكمل بياناتك، وابدأ فورًا من لوحتك الخاصة.
          </p>
        </aside>

        <form className="space-y-6 reveal-delay-1" onSubmit={handleSubmit}>
          <div>
            <span className="section-kicker">تسجيل</span>
            <h1 className="mt-3 text-4xl font-black text-[var(--text-strong)]">إنشاء حساب جديد</h1>
            <p className="mt-3 text-[var(--body-green)]">اختر دورك ثم أكمل النموذج.</p>
          </div>

          <div className="glass-card soft-lift p-6 md:p-8">
            <div className="grid gap-3 sm:grid-cols-3">
              {ROLE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value)}
                  className={`rounded-2xl border p-4 text-right transition-all ${
                    role === option.value
                      ? "border-[var(--action-green)] bg-[rgba(23,163,74,0.1)]"
                      : "border-[rgba(17,122,58,0.1)] bg-white/70 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[var(--action-green)]">{option.icon}</div>
                  <div className="mt-2 font-bold text-[var(--heading-green)]">{option.label}</div>
                  <p className="mt-1 text-xs leading-6 text-[var(--body-green)]">{option.description}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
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
                <FiMail className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field pr-11"
                  placeholder="البريد الإلكتروني"
                />
              </div>
              <div className="relative md:col-span-2">
                <FiLock className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="input-field pr-11"
                  placeholder="كلمة المرور (٨ أحرف على الأقل)"
                  minLength={8}
                  required
                />
              </div>

              {role === "donor" && (
                <div className="relative md:col-span-2">
                  <FiHeart className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="input-field pr-11"
                    placeholder="رقم الهاتف (اختياري)"
                  />
                </div>
              )}

              {role === "refugee" && (
                <>
                  <input
                    name="age"
                    type="number"
                    value={form.age}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="العمر"
                    required
                  />
                  <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                  <div className="relative md:col-span-2">
                    <FiMapPin className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                    <input
                      name="camp_location"
                      value={form.camp_location}
                      onChange={handleChange}
                      className="input-field pr-11"
                      placeholder="موقع المخيم"
                      required
                    />
                  </div>
                </>
              )}
            </div>

            {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

            <div className="mt-6 premium-divider" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" variant="primary" isLoading={isLoading}>
                <FiUserPlus />
                إنشاء الحساب
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
