"use client";

import Link from "next/link";
import Image from "next/image";
import type { Camp } from "@/lib/camps";
import { FiMapPin, FiChevronLeft, FiHeart } from "react-icons/fi";

export default function CampCard({ camp }: { camp: Camp }) {
  const topNeeds = camp.needs.slice(0, 2).map((n) => `${n.item} (${n.qty})`).join(" • ");

  return (
    <article className="group relative overflow-hidden rounded-2xl shadow-lg transition-all hover:scale-[1.015] hover:shadow-2xl">
      <Link href={`/camps/${camp.id}`} className="block">
        <div className="relative h-44 w-full">
          {camp.image ? (
            <Image src={camp.image} alt={camp.name} fill className="object-cover" />
          ) : (
            <div className="h-44 w-full bg-gradient-to-br from-white/6 to-white/3" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/12 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

          <div className="absolute left-4 bottom-4 w-[calc(100%-3rem)] rounded-xl bg-white/10 p-3 backdrop-blur-sm text-white">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <h3 className="text-lg font-extrabold leading-tight">{camp.name}</h3>
                <p className="mt-1 text-xs text-white/80 flex items-center gap-2">
                  <FiMapPin className="text-[var(--action-green)]" /> {camp.location}
                </p>
                <p className="mt-2 text-sm text-white/80 line-clamp-2">{camp.description}</p>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-2">
                <span className="rounded-full bg-[rgba(23,163,74,0.12)] px-3 py-1 text-xs font-semibold text-[var(--heading-green)]">محتاج الآن</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/80">{topNeeds}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>

      <div className="absolute right-4 top-3 flex items-center gap-2">
        <Link href={`/dashboard/donor/donate?camp=${encodeURIComponent(camp.name)}`} className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-[var(--heading-green)] shadow-sm transition-transform hover:-translate-y-0.5">
          <FiHeart /> تبرع
        </Link>
      </div>

      <div className="border-t border-white/6 bg-white/2 p-3">
        <div className="flex items-center justify-between text-sm text-[var(--body-green)]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold">احتياجات</span>
            <span className="text-xs">{camp.needs.length} بنود</span>
          </div>
          <Link href={`/camps/${camp.id}`} className="flex items-center gap-2 text-[var(--heading-green)]">
            عرض التفاصيل <FiChevronLeft />
          </Link>
        </div>
      </div>
    </article>
  );
}
