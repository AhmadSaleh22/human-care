"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import RefugeesTable from "@/components/RefugessTable";
import { refugeesAPI } from "@/lib/api";
import { FiSave, FiX } from "react-icons/fi";

type Refugee = {
  id: number;
  name: string;
  age: number;
  gender: string;
  camp_location: string;
  registration_date: string;
};

const emptyForm = { name: "", age: "", gender: "male", camp_location: "" };

export default function ManagerRefugeesPage() {
  const [editing, setEditing] = useState<Refugee | null | undefined>(undefined);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const openForm = (refugee: Refugee | null) => {
    setEditing(refugee);
    setForm(
      refugee
        ? { name: refugee.name, age: String(refugee.age), gender: refugee.gender, camp_location: refugee.camp_location }
        : emptyForm
    );
    setError("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { name: form.name, age: Number(form.age), gender: form.gender, camp_location: form.camp_location };
      if (editing) {
        await refugeesAPI.update(editing.id, payload);
      } else {
        await refugeesAPI.create(payload);
      }
      setEditing(undefined);
      setRefreshKey((k) => k + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر حفظ بيانات اللاجئ");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة المدير</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">اللاجئون</h1>
        <p className="mt-3 text-[var(--body-green)]">إدارة سجلات اللاجئين: بحث، تعديل، حذف، وإضافة تسجيل جديد.</p>
      </div>

      {editing !== undefined && (
        <form onSubmit={handleSubmit} className="glass-card soft-lift p-6 md:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-[var(--text-strong)]">
              {editing ? "تعديل بيانات لاجئ" : "تسجيل لاجئ جديد"}
            </h2>
            <button type="button" onClick={() => setEditing(undefined)} className="text-[var(--body-green)]">
              <FiX />
            </button>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="الاسم الكامل" required />
            <input name="age" type="number" value={form.age} onChange={handleChange} className="input-field" placeholder="العمر" required />
            <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
            <input
              name="camp_location"
              value={form.camp_location}
              onChange={handleChange}
              className="input-field"
              placeholder="موقع المخيم"
              required
            />
          </div>

          {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

          <div className="mt-6">
            <Button type="submit" variant="primary" isLoading={saving}>
              <FiSave />
              حفظ
            </Button>
          </div>
        </form>
      )}

      <RefugeesTable key={refreshKey} onEdit={openForm} />
    </div>
  );
}
