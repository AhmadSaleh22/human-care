import CampsGrid from "@/components/common/CampsGrid";
import { campsAPI } from "@/lib/api";
import type { Camp } from "@/lib/camps";
import { FiMapPin } from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function CampsPage() {
  let camps: Camp[] = [];
  let error = "";

  try {
    camps = await campsAPI.getAll();
  } catch {
    error = "تعذر تحميل بيانات المخيمات من الخادم. تأكد من تشغيل الخادم الخلفي.";
  }

  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="section-kicker">المخيمات</span>
          <h1 className="mt-4 section-title">كل المخيمات التي تحتاج دعمًا</h1>
          <p className="section-subtitle">
            <FiMapPin className="inline" /> استعرض المخيمات المسجلة، اطّلع على احتياجاتها، ثم انتقل إلى التبرع مباشرة.
          </p>
        </div>

        <div className="mt-10">
          {error ? (
            <div className="glass-card p-6 text-center text-red-600">{error}</div>
          ) : camps.length === 0 ? (
            <div className="glass-card p-6 text-center text-[var(--body-green)]">لا توجد مخيمات مسجلة بعد.</div>
          ) : (
            <CampsGrid camps={camps} />
          )}
        </div>
      </div>
    </div>
  );
}
