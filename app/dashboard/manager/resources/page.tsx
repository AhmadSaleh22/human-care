"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { campsAPI, resourcesAPI } from "@/lib/api";
import { FiPackage, FiSend } from "react-icons/fi";

type Resource = { id: number; name: string; quantity: number; unit: string };
type Camp = { id: number; name: string };

export default function ManagerResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [camps, setCamps] = useState<Camp[]>([]);
  const [loading, setLoading] = useState(true);
  const [allocateForm, setAllocateForm] = useState({ resource_id: "", camp_id: "", quantity: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [resourceList, campList] = await Promise.all([resourcesAPI.getAll(), campsAPI.getAll()]);
      setResources(resourceList);
      setCamps(campList);
    } catch {
      setError("تعذر تحميل الموارد");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAllocateForm((s) => ({ ...s, [name]: value }));
  };

  const handleAllocate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus("");
    setError("");
    try {
      await resourcesAPI.allocate(
        Number(allocateForm.resource_id),
        Number(allocateForm.camp_id),
        Number(allocateForm.quantity)
      );
      setStatus("تم توزيع المورد إلى المخيم بنجاح");
      setAllocateForm({ resource_id: "", camp_id: "", quantity: "" });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر توزيع المورد");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="glass-card soft-lift p-6 md:p-8">
        <span className="section-kicker">لوحة المدير</span>
        <h1 className="mt-3 text-3xl font-black text-[var(--text-strong)]">الموارد</h1>
        <p className="mt-3 text-[var(--body-green)]">اطّلع على المخزون المتاح ووزّعه على المخيمات.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <div key={resource.id} className="feature-card p-5">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
              <FiPackage />
            </div>
            <h3 className="mt-3 text-lg font-black text-[var(--text-strong)]">{resource.name}</h3>
            <p className="mt-1 text-2xl font-black text-[var(--heading-green)]">
              {resource.quantity} <span className="text-sm font-medium text-[var(--body-green)]">{resource.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAllocate} className="glass-card soft-lift p-6 md:p-8">
        <h2 className="text-xl font-black text-[var(--text-strong)]">توزيع مورد على مخيم</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <select name="resource_id" value={allocateForm.resource_id} onChange={handleChange} className="input-field" required>
            <option value="">اختر موردًا</option>
            {resources.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.quantity} {r.unit})
              </option>
            ))}
          </select>
          <select name="camp_id" value={allocateForm.camp_id} onChange={handleChange} className="input-field" required>
            <option value="">اختر مخيمًا</option>
            {camps.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            name="quantity"
            type="number"
            min={1}
            value={allocateForm.quantity}
            onChange={handleChange}
            className="input-field"
            placeholder="الكمية"
            required
          />
        </div>

        {status && <div className="mt-4 rounded-2xl bg-[rgba(23,163,74,0.08)] px-4 py-3 text-sm text-[var(--heading-green)]">{status}</div>}
        {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

        <div className="mt-6">
          <Button type="submit" variant="primary" isLoading={saving}>
            <FiSend />
            توزيع
          </Button>
        </div>
      </form>
    </div>
  );
}
