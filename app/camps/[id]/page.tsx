import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/common/Button";
import { campsAPI } from "@/lib/api";
import { FiArrowLeft, FiHeart, FiMapPin, FiPackage } from "react-icons/fi";

export const dynamic = "force-dynamic";

type CampNeed = { id: number; item: string; qty: number };

type Camp = {
  id: number;
  name: string;
  location: string;
  description: string;
  image?: string;
  needs: CampNeed[];
};

export default async function CampDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let camp: Camp | null = null;
  try {
    camp = await campsAPI.getById(id);
  } catch {
    camp = null;
  }

  if (!camp) {
    notFound();
  }

  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/camps" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--heading-green)]">
          <FiArrowLeft />
          كل المخيمات
        </Link>

        <div className="reveal mt-6 overflow-hidden rounded-[2rem] border border-[rgba(17,122,58,0.08)] shadow-[0_20px_80px_rgba(23,163,74,0.1)]">
          <div className="relative h-72 w-full md:h-96">
            {camp.image ? (
              <Image src={camp.image} alt={camp.name} fill className="object-cover" priority />
            ) : (
              <div className="h-full w-full bg-[rgba(23,163,74,0.1)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">محتاج الآن</span>
              <h1 className="mt-3 text-3xl font-black md:text-5xl">{camp.name}</h1>
              <p className="mt-2 flex items-center gap-2 text-white/85">
                <FiMapPin /> {camp.location}
              </p>
            </div>
          </div>

          <div className="bg-white/80 p-6 md:p-8">
            <p className="max-w-3xl text-lg leading-8 text-[var(--body-green)]">{camp.description}</p>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--heading-green)]">
                <FiPackage />
                الاحتياجات الحالية
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {camp.needs.length === 0 ? (
                  <p className="text-sm text-[var(--body-green)]">لا توجد احتياجات مسجلة حاليًا.</p>
                ) : (
                  camp.needs.map((need) => (
                    <div key={need.id} className="feature-card p-4">
                      <div className="text-sm text-[var(--body-green)]">{need.item}</div>
                      <div className="mt-1 text-xl font-black text-[var(--heading-green)]">{need.qty}</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-8 premium-divider" />
            <div className="mt-6">
              <Link href={`/dashboard/donor/donate?camp=${encodeURIComponent(camp.name)}`}>
                <Button variant="primary" size="lg">
                  <FiHeart />
                  تبرع لهذا المخيم
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
