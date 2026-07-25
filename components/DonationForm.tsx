"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import { FiCreditCard, FiGift, FiMail, FiMessageSquare, FiHeart, FiShield, FiUsers } from "react-icons/fi";
import { enqueueOperation } from "@/lib/offlineQueue";

type DonationFormProps = {
  selectedCamp?: string;
};

export default function DonationForm({ selectedCamp = "" }: DonationFormProps) {
  const [form, setForm] = useState({ name: "", email: "", amount: "", currency: "USD", note: "", camp: selectedCamp });
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedCamp) {
      setForm((current) => (current.camp === selectedCamp ? current : { ...current, camp: selectedCamp }));
    }
  }, [selectedCamp]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target as any;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");
    try {
      enqueueOperation("donation", { ...form, createdAt: Date.now(), source: selectedCamp ? "camp-detail" : "donation-form" });
      setStatus("تم إيداع التبرع محليًا وسيتم مزامنته لاحقًا");
      setForm({ name: "", email: "", amount: "", currency: "USD", note: "", camp: selectedCamp });
    } catch {
      setStatus("فشل مؤقت، يرجى المحاولة لاحقًا");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <aside className="hero-panel reveal overflow-hidden rounded-[2rem] p-6 text-white md:p-8">
          <span className="floating-chip">
            <FiGift />
            خطوة التبرع
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight">حوّل التبرع إلى تجربة هادئة وواضحة.</h1>
          <p className="mt-4 max-w-xl leading-8 text-white/80">
            التصميم الجديد يجعل الشاشة أكثر حياة عبر لوح جانبي حي، ثم بطاقة نموذج نظيفة للمحتوى الفعلي.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="soft-lift rounded-[1.4rem] bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <FiHeart />
                أثر سريع
              </div>
              <div className="mt-2 text-2xl font-black">دعم مباشر للمحتاجين</div>
              <p className="mt-2 text-sm leading-7 text-white/75">كل مساهمة تظهر كإجراء واضح وسريع التأثير.</p>
            </div>
            <div className="soft-lift rounded-[1.4rem] bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <FiShield />
                ثقة أعلى
              </div>
              <div className="mt-2 text-2xl font-black">واجهة مريحة للعين</div>
              <p className="mt-2 text-sm leading-7 text-white/75">تنظيم أبسط يجعل الإجراء أكثر وضوحًا وأقل توترًا.</p>
            </div>
            <div className="soft-lift rounded-[1.4rem] bg-white/10 p-4 backdrop-blur-md sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <FiUsers />
                وصول أسرع
              </div>
              <div className="mt-2 text-2xl font-black">تبرع يصل إلى القنوات الصحيحة</div>
              <p className="mt-2 text-sm leading-7 text-white/75">اللوحة الجديدة تشرح ما يحدث بعد الضغط مباشرة.</p>
            </div>
          </div>
        </aside>

        <form className="space-y-6 reveal-delay-1" onSubmit={handleSubmit}>
          <div>
            <span className="section-kicker">تبرع</span>
            <h1 className="mt-3 text-4xl font-black text-[var(--text-strong)]">إتمام تبرع جديد</h1>
            <p className="mt-3 text-[var(--body-green)]">واجهة خفيفة وواضحة تركز على المبلغ وطريقة الإرسال.</p>
          </div>

          <div className="glass-card soft-lift p-6 md:p-8">
            {selectedCamp && (
              <div className="mb-5 rounded-2xl border border-[rgba(17,122,58,0.08)] bg-[rgba(23,163,74,0.08)] px-4 py-3 text-sm text-[var(--heading-green)]">
                أنت تتبرع الآن للمخيم: <span className="font-bold">{selectedCamp}</span>
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative">
                <FiGift className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input name="name" value={form.name} onChange={handleChange} className="input-field pr-11" placeholder="الاسم الكامل" />
              </div>
              <div className="relative">
                <FiMail className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input name="email" value={form.email} onChange={handleChange} className="input-field pr-11" placeholder="البريد الإلكتروني" type="email" />
              </div>
              <div className="relative">
                <FiCreditCard className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input name="amount" value={form.amount} onChange={handleChange} className="input-field pr-11" placeholder="المبلغ" type="number" />
              </div>
              <select name="currency" value={form.currency} onChange={handleChange} className="input-field">
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="SAR">SAR</option>
              </select>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="relative">
                <FiUsers className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--action-green)]" />
                <input name="camp" value={form.camp} onChange={handleChange} className="input-field pr-11" placeholder="المخيم المستهدف" />
              </div>
              <div className="rounded-2xl bg-[rgba(23,163,74,0.06)] px-4 py-3 text-sm text-[var(--body-green)]">
                <div className="font-semibold text-[var(--heading-green)]">المسار الحالي</div>
                <p className="mt-1 leading-7">من صفحة المخيم أو من صفحة التبرع العامة. يمكن تعديل المخيم يدويًا أيضًا.</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-3 text-sm font-bold text-[var(--heading-green)]">مبالغ سريعة</div>
              <div className="flex flex-wrap gap-3">
                {[50, 100, 250, 500].map((v) => (
                  <button key={v} type="button" onClick={() => setForm((s) => ({ ...s, amount: String(v) }))} className="floating-chip bg-[rgba(23,163,74,0.1)] text-[var(--heading-green)]">
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative mt-4">
              <FiMessageSquare className="pointer-events-none absolute right-4 top-4 text-[var(--action-green)]" />
              <textarea name="note" value={form.note} onChange={handleChange} className="input-field min-h-32 pr-11" placeholder="ملاحظة اختيارية"></textarea>
            </div>
            <div className="mt-6 premium-divider" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" variant="primary" isLoading={isLoading}>إرسال التبرع</Button>
              <Button type="button" variant="outline" onClick={() => { enqueueOperation("donation", { ...form, savedAsDraft: true }); setStatus("تم حفظ المسودة محليًا"); }}>حفظ لاحقًا</Button>
            </div>
            {status && <div className="mt-4 text-sm text-[var(--body-green)]/90">{status}</div>}
            <p className="mt-4 text-sm leading-7 text-[var(--body-green)]/80">
              بعد الإرسال، ستظهر لك رسالة تأكيد فورية مع تفاصيل موجزة عن المساهمة.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
