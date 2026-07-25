"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import { requestsAPI } from "@/lib/api";
import { FiClipboard, FiSend } from "react-icons/fi";

export default function RefugeeRequestPage() {
  const [form, setForm] = useState({ item: "", description: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");
    setError("");
    try {
      await requestsAPI.create(form);
      setStatus("تم إرسال طلبك بنجاح، يمكنك متابعة حالته من صفحة حالة الطلبات");
      setForm({ item: "", description: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إرسال الطلب");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة اللاجئ</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">طلب مساعدة جديد</h1>
        <p className="mt-3 text-[var(--body-green)]">أخبرنا ما الذي تحتاجه وسيقوم فريق الإدارة بمراجعة طلبك.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card soft-lift p-6 md:p-8">
        <div className="grid gap-4">
          <div className="relative">
            <FiClipboard className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
            <input
              name="item"
              value={form.item}
              onChange={handleChange}
              className="input-field pr-11"
              placeholder="ما الذي تحتاجه؟ (مثال: بطانيات، ماء، أدوية)"
              required
            />
          </div>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="input-field min-h-32"
            placeholder="وصف إضافي (اختياري)"
          />
        </div>

        {status && <div className="mt-4 rounded-2xl bg-[rgba(23,163,74,0.08)] px-4 py-3 text-sm text-[var(--heading-green)]">{status}</div>}
        {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

        <div className="mt-6">
          <Button type="submit" variant="primary" isLoading={isLoading}>
            <FiSend />
            إرسال الطلب
          </Button>
        </div>
      </form>
    </div>
  );
}
