import Link from "next/link";
import Button from "@/components/common/Button";
import { FiCheckCircle, FiHeart, FiMapPin, FiShield, FiUsers } from "react-icons/fi";

const missionPoints = [
  "ربط المتبرعين بالمخيمات التي تحتاج دعمًا مباشرًا وشفافًا.",
  "منح مديري المخيمات أدوات واضحة لإدارة الموارد والتوزيع.",
  "تمكين اللاجئين من تسجيل بياناتهم ومتابعة طلبات المساعدة بأنفسهم.",
];

const values = [
  { title: "الشفافية", description: "كل تبرع وكل مورد قابل للتتبع من لحظة التسجيل حتى الوصول للمخيم.", icon: <FiShield /> },
  { title: "الأثر المباشر", description: "مسار قصير وواضح بين نية التبرع والمساهمة الفعلية.", icon: <FiHeart /> },
  { title: "الوصول للجميع", description: "واجهة واحدة تخدم المدير والمتبرع واللاجئ بنفس السهولة.", icon: <FiUsers /> },
];

export default function AboutPage() {
  return (
    <div className="page-shell px-4 py-10 md:py-16">
      <div className="mx-auto max-w-5xl">
        <section className="hero-panel reveal overflow-hidden rounded-[2rem] p-8 text-white md:p-10">
          <span className="floating-chip">
            <FiMapPin />
            من نحن
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">HumanityCare منصة إنسانية موحّدة</h1>
          <p className="mt-4 max-w-2xl leading-8 text-white/85">
            نبني جسرًا بين المتبرعين والمخيمات واللاجئين، عبر منصة واحدة تدير التسجيل والموارد والتبرعات بشفافية تامة.
          </p>
        </section>

        <section className="modern-section">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card soft-lift p-6 md:p-8">
              <span className="section-kicker">رسالتنا</span>
              <h2 className="mt-3 text-2xl font-black text-[var(--text-strong)]">لماذا بنينا هذه المنصة؟</h2>
              <div className="mt-5 space-y-4">
                {missionPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/75 p-4">
                    <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[rgba(23,163,74,0.1)] text-[var(--action-green)]">
                      <FiCheckCircle />
                    </div>
                    <p className="text-sm leading-7 text-[var(--text-strong)]/85">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {values.map((value) => (
                <article key={value.title} className="feature-card soft-lift p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(23,163,74,0.1)] text-xl text-[var(--action-green)]">
                    {value.icon}
                  </div>
                  <h3 className="mt-4 text-xl font-black text-[var(--text-strong)]">{value.title}</h3>
                  <p className="mt-2 leading-7 text-[var(--body-green)]">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-10">
          <div className="hero-panel overflow-hidden rounded-[2rem] p-8 md:p-10">
            <div className="flex flex-col gap-6 text-white md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-3xl font-black md:text-4xl">جاهز للانضمام؟</h2>
                <p className="mt-3 max-w-xl leading-8 text-white/85">
                  ابدأ من صفحة المخيمات لتتعرف على من يحتاج الدعم، أو سجّل مباشرة لتبدأ رحلتك.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/camps">
                  <Button variant="outline-light">
                    <FiMapPin />
                    المخيمات
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary">
                    <FiUsers />
                    التسجيل الموحد
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
