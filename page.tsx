"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "@/components/common/Button";
import CampsGrid from "@/components/common/CampsGrid";
import { CAMPS } from "@/lib/camps";
import {
  FiArrowLeft,
  FiBarChart2,
  FiCheckCircle,
  FiGift,
  FiHeart,
  FiInfo,
  FiMapPin,
  FiSearch,
  FiShield,
  FiStar,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const visitorStats = [
  { value: "3", label: "مخيمات بارزة", icon: <FiMapPin /> },
  { value: "1", label: "بوابة تسجيل موحدة", icon: <FiUsers /> },
  { value: "24/7", label: "تصفح ومتابعة", icon: <FiZap /> },
];

const donationSteps = [
  {
    title: "استعرض المخيمات",
    description: "تصفح المخيمات من الصفحة الرئيسية أو من صفحة المخيمات العامة لتتعرف على الحاجة سريعًا.",
    icon: <FiMapPin />,
  },
  {
    title: "اعرف أين يحتاج الدعم",
    description: "اقرأ البطاقة والاحتياجات الأساسية لتفهم أثر تبرعك قبل أن تبدأ.",
    icon: <FiSearch />,
  },
  {
    title: "ابدأ التبرع",
    description: "من صفحة التفاصيل انتقل إلى نموذج التبرع مع اسم المخيم جاهزًا ومحددًا مسبقًا.",
    icon: <FiGift />,
  },
  {
    title: "أكمل مساهمتك",
    description: "أدخل المبلغ والمعلومات الأساسية ثم أرسل التبرع أو احفظه للعودة لاحقًا.",
    icon: <FiHeart />,
  },
];

const trustPoints = [
  "صفحة رئيسية مخصصة للزائر منذ اللحظة الأولى",
  "تسجيل ودخول واضحان من نقطة واحدة لجميع الفئات",
  "قسم مخيمات حيّ يسهّل الوصول للتفاصيل والتبرع",
  "صفحة من نحن تعرض القصة والرسالة والهدف بوضوح",
];

const routeCards = [
  {
    title: "المخيمات",
    description: "تعرّف على المخيمات واحتياجاتها وافتح التفاصيل مباشرة.",
    href: "/camps",
    icon: <FiMapPin />,
  },
  {
    title: "من نحن",
    description: "تعرف على رسالة المنصة وكيف تخدم الزائر والمتبرع.",
    href: "/about",
    icon: <FiInfo />,
  },
  {
    title: "التسجيل الموحد",
    description: "ابدأ من صفحة واحدة ثم اختر دورك داخل النموذج بسهولة.",
    href: "/register",
    icon: <FiUsers />,
  },
  {
    title: "تسجيل الدخول",
    description: "دخول بسيط وواضح لكل المستخدمين من نفس الصفحة.",
    href: "/login",
    icon: <FiShield />,
  },
];

export default function HomePage() {
  return (
    <div className="page-shell">
      <section className="relative overflow-hidden pb-14 pt-8 md:pb-20 md:pt-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(23,163,74,0.18),transparent_30%),radial-gradient(circle_at_left_center,rgba(17,122,58,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.45),rgba(255,255,255,0.12))]" />
        <div className="hero-grid mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-[1.08fr_0.92fr] md:px-6 lg:px-8">
          <div className="flex flex-col justify-center reveal">
            <span className="section-kicker self-start">منصة إنسانية موثوقة</span>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-[var(--text-strong)] md:text-6xl">
              HumanityCare
              <span className="mt-3 block text-[var(--heading-green)]">بوابة سهلة للتعرف على المخيمات، والتبرع، والتسجيل</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--body-green)] md:text-xl">
              صُممت الصفحة الرئيسية لتكون مدخلًا عامًا وأنيقًا: يتعرف الزائر على المخيمات، يفهم القصة، ثم ينتقل إلى التبرع أو التسجيل بسهولة.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/camps">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <FiMapPin />
                  استعرض المخيمات
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <FiUsers />
                  ابدأ التسجيل
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <FiInfo />
                  من نحن
                </Button>
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 reveal-delay-1">
              {visitorStats.map((item) => (
                <div key={item.label} className="glass-card soft-lift px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-black text-[var(--heading-green)]">{item.value}</div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
                      {item.icon}
                    </div>
                  </div>
                  <div className="mt-1 text-sm text-[var(--body-green)]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center reveal-delay-2">
            <div className="hero-panel relative w-full overflow-hidden rounded-[2rem] p-5 md:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.1),transparent_28%)]" />
              <div className="relative grid gap-4">
                <div className="floating-chip absolute left-4 top-4 z-10">
                  <FiStar />
                  بوابة الزائر
                </div>

                <div className="overflow-hidden rounded-[1.7rem] border border-white/15 bg-white/10 p-4 backdrop-blur-md md:p-5">
                  <div className="flex items-center justify-between gap-4 text-white">
                    <div>
                      <p className="text-sm/6 text-white/75">رحلة التبرع</p>
                      <h2 className="mt-1 text-2xl font-extrabold">من التعرف على المخيم إلى إتمام التبرع</h2>
                    </div>
                    <div className="rounded-2xl bg-white/15 px-3 py-2 text-sm font-semibold text-white">مباشر</div>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center text-white">
                    <div className="rounded-2xl bg-white/10 p-3">
                      <div className="text-xl font-black">01</div>
                      <div className="mt-1 text-xs text-white/70">استعرض المخيمات</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3">
                      <div className="text-xl font-black">02</div>
                      <div className="mt-1 text-xs text-white/70">افتح التفاصيل</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3">
                      <div className="text-xl font-black">03</div>
                      <div className="mt-1 text-xs text-white/70">تبرع الآن</div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
                  <div className="hero-card p-3">
                    <Image
                      src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80"
                      alt="مشهد إنساني للمخيمات"
                      width={800}
                      height={560}
                      className="h-56 w-full rounded-[1.2rem] object-cover md:h-full"
                      priority
                    />
                  </div>
                  <div className="grid gap-4">
                    <div className="hero-card p-4 soft-lift">
                      <div className="flex items-center gap-3">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-2xl text-[var(--action-green)]">
                          <FiCheckCircle />
                        </div>
                        <div>
                          <h3 className="font-bold text-[var(--text-strong)]">تجربة مريحة</h3>
                          <p className="text-sm text-[var(--body-green)]">كل زر يقود المستخدم للمكان الصحيح دون ازدحام أو تشتت.</p>
                        </div>
                      </div>
                    </div>
                    <div className="hero-card p-4 soft-lift">
                      <div className="flex items-center gap-3">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-2xl text-[var(--action-green)]">
                          <FiShield />
                        </div>
                        <div>
                          <h3 className="font-bold text-[var(--text-strong)]">مسار واضح</h3>
                          <p className="text-sm text-[var(--body-green)]">تسجيل ودخول واضحان، ثم اختيار المسار المناسب من داخل الصفحة نفسها.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="modern-section">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center reveal">
            <span className="section-kicker">دليل التبرع</span>
            <h2 className="mt-4 section-title">كيف تبدأ التبرع بسرعة وبوضوح؟</h2>
            <p className="section-subtitle">
              من الصفحة الرئيسية إلى المخيمات ثم إلى التفاصيل والتبرع، المسار كله واضح وموجّه للزائر من دون أي تعقيد.
            </p>
          </div>

          <div className="modern-grid mt-12 md:grid-cols-2 xl:grid-cols-4">
            {donationSteps.map((step, index) => (
              <article key={step.title} className="feature-card soft-lift p-6 reveal-delay-1">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <span className="badge">الخطوة {index + 1}</span>
                    <div className="mt-4 grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-xl text-[var(--action-green)]">
                      {step.icon}
                    </div>
                    <h3 className="mt-4 text-2xl font-black text-[var(--text-strong)]">{step.title}</h3>
                    <p className="mt-3 leading-7 text-[var(--body-green)]">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-5xl rounded-[2rem] border border-[rgba(17,122,58,0.08)] bg-white/80 p-6 shadow-[0_16px_60px_rgba(23,163,74,0.08)] md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-black text-[var(--text-strong)]">هل ترغب بالبدء الآن؟</h3>
                <p className="mt-2 text-[var(--body-green)]">افتح صفحة المخيمات، اختر بطاقة، ثم انتقل إلى التبرع مباشرة.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/camps">
                  <Button variant="primary">
                    استعرض المخيمات
                    <FiMapPin />
                  </Button>
                </Link>
                <Link href="/dashboard/donor/donate">
                  <Button variant="outline">
                    صفحة التبرع
                    <FiGift />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="modern-section bg-[rgba(255,255,255,0.48)]">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2.2rem] border border-[rgba(17,122,58,0.08)] bg-[radial-gradient(circle_at_top_right,rgba(23,163,74,0.14),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.9),rgba(236,251,233,0.92))] shadow-[0_20px_80px_rgba(23,163,74,0.1)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div className="p-6 md:p-8 lg:p-10">
                <span className="section-kicker">المخيمات</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-[var(--text-strong)] md:text-5xl">المخيمات التي تحتاج دعمًا</h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--body-green)]">
                  استعرض المخيمات الأكثر احتياجًا، شاهد التفاصيل، ثم انتقل مباشرة إلى التبرع من صفحة المخيم نفسها.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--heading-green)] shadow-sm">{CAMPS.length} مخيمات معروضة</div>
                  <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--heading-green)] shadow-sm">عرض مباشر للاحتياج</div>
                  <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--heading-green)] shadow-sm">انتقال سريع للتبرع</div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/camps">
                    <Button variant="primary">
                      عرض جميع المخيمات
                      <FiMapPin />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button variant="outline">
                      تعرّف على المنصة
                      <FiInfo />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[22rem] p-4 md:p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.55),transparent_55%)]" />
                <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/60 bg-white/70 p-4 shadow-[0_20px_60px_rgba(23,163,74,0.12)] backdrop-blur">
                  <Image
                    src={CAMPS[0]?.image ?? "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80"}
                    alt={CAMPS[0]?.name ?? "مخيم"}
                    fill
                    className="object-cover opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm text-white/75">مخيم بارز</p>
                        <h3 className="text-2xl font-black">{CAMPS[0]?.name ?? "مخيم أ"}</h3>
                      </div>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">محتاج الآن</span>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-white/85">
                      بطاقة تعريفية مباشرة تعطي الزائر لمحة سريعة عن المخيم قبل الانتقال إلى التفاصيل الكاملة.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <CampsGrid camps={CAMPS.slice(0, 3)} />
          </div>
        </div>
      </section>

      <section className="modern-section bg-white/5">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="glass-card soft-lift p-6 md:p-8">
              <span className="section-kicker">ما الذي يميز المنصة؟</span>
              <h2 className="mt-4 text-3xl font-black text-[var(--text-strong)]">واجهة موثوقة للزائر قبل أي خطوة داخلية</h2>
              <div className="mt-6 space-y-4">
                {trustPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/75 p-4">
                    <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-full bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
                      <FiCheckCircle />
                    </div>
                    <p className="text-sm leading-7 text-[var(--text-strong)]/85">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-panel overflow-hidden rounded-[2rem] p-6 md:p-8">
              <div className="relative z-10 text-white">
                <span className="badge bg-white/15 text-white">جاهز للانتقال</span>
                <h2 className="mt-4 text-3xl font-black md:text-5xl">ابدأ من هنا ثم انتقل للمخيمات أو التسجيل أو الدخول.</h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                  الصفحة الرئيسية أصبحت نقطة بداية جميلة وواضحة، بحيث لا يشعر الزائر أنه دخل لوحة داخلية، بل واجهة رحبة ومفهومة.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/about">
                    <Button variant="outline-light">
                      من نحن
                      <FiInfo />
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="primary">
                      التسجيل الموحد
                      <FiUsers />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="hero-panel overflow-hidden rounded-[2rem] p-8 md:p-10 reveal">
            <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div className="text-white">
                <span className="badge bg-white/15 text-white">خطوتك التالية</span>
                <h2 className="mt-4 text-3xl font-black md:text-5xl">تجربة زائر أجمل، ومسار تبرع أوضح، وصفحات جاهزة للنشر.</h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                  من الرئيسية إلى المخيمات ثم إلى التبرع أو التسجيل، كل شيء أصبح مرتبًا ويقود المستخدم بشكل طبيعي.
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-[1.7rem] bg-white/10 p-4 backdrop-blur-md md:p-5">
                <Link href="/camps">
                  <Button variant="outline-light" size="lg" className="w-full">المخيمات <FiMapPin /></Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="lg" className="w-full">التسجيل الموحد <FiUsers /></Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline-light" size="lg" className="w-full">تسجيل الدخول <FiShield /></Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
