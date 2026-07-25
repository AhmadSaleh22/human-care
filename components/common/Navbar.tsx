"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiHome, FiLogIn, FiUsers, FiGift, FiLayout, FiHeart, FiClipboard, FiDroplet, FiPackage, FiActivity, FiMapPin, FiInfo } from "react-icons/fi";
import { clearSession } from "@/lib/auth";

const iconMap: Record<string, React.ReactNode> = {
  "/": <FiHome />,
  "/camps": <FiMapPin />,
  "/about": <FiInfo />,
  "/login": <FiLogIn />,
  "/register": <FiUsers />,
  "/dashboard/manager": <FiLayout />,
  "/dashboard/manager/refugees": <FiUsers />,
  "/dashboard/manager/resources": <FiPackage />,
  "/dashboard/donor": <FiHeart />,
  "/dashboard/donor/donate": <FiGift />,
  "/dashboard/donor/history": <FiClipboard />,
  "/dashboard/refugee": <FiHome />,
  "/dashboard/refugee/request": <FiActivity />,
  "/dashboard/refugee/status": <FiDroplet />,
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncAuthState = () => {
      setIsLoggedIn(!!localStorage.getItem("access_token"));
      setUserRole(localStorage.getItem("user_role"));
    };
    syncAuthState();
    window.addEventListener("storage", syncAuthState);
    return () => window.removeEventListener("storage", syncAuthState);
  }, [pathname]);

  const handleLogout = () => {
    clearSession();
    setIsLoggedIn(false);
    setUserRole(null);
    router.push("/login");
  };

  // روابط لغير المسجلين (تظهر للزوار)
  const publicLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/camps", label: "المخيمات" },
    { href: "/about", label: "من نحن" },
    { href: "/register", label: "التسجيل" },
    { href: "/login", label: "تسجيل الدخول" },
  ];

  // روابط حسب دور المستخدم بعد تسجيل الدخول
  const getLoggedInLinks = () => {
    const commonLinks = [
      { href: "/", label: "الرئيسية" },
      { href: "/camps", label: "المخيمات" },
      { href: "/about", label: "من نحن" },
    ];
    
    if (userRole === "manager") {
      return [
        ...commonLinks,
        { href: "/dashboard/manager", label: "لوحة التحكم" },
        { href: "/dashboard/manager/refugees", label: "اللاجئين" },
        { href: "/dashboard/manager/resources", label: "الموارد" },
      ];
    } else if (userRole === "donor") {
      return [
        ...commonLinks,
        { href: "/dashboard/donor", label: "لوحة التحكم" },
        { href: "/dashboard/donor/donate", label: "تبرع" },
        { href: "/dashboard/donor/history", label: "تاريخ تبرعاتي" },
      ];
    } else if (userRole === "refugee") {
      return [
        ...commonLinks,
        { href: "/dashboard/refugee", label: "لوحة التحكم" },
        { href: "/dashboard/refugee/request", label: "طلب مساعدة" },
        { href: "/dashboard/refugee/status", label: "حالة طلباتي" },
      ];
    }
    
    return [...commonLinks, { href: "/login", label: "تسجيل الدخول" }, { href: "/register", label: "التسجيل" }];
  };

  const navLinks = isLoggedIn ? getLoggedInLinks() : publicLinks;

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? "border-b border-white/70 bg-white/78 shadow-[0_18px_50px_rgba(15,138,68,0.1)] backdrop-blur-xl" : "bg-[rgba(223,252,224,0.72)] backdrop-blur-xl"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/80 text-2xl shadow-[0_12px_30px_rgba(25,167,81,0.15)] transition-transform group-hover:-translate-y-0.5 group-hover:scale-105">
              🏕️
            </span>
            <span className="brand-accent bg-clip-text text-xl font-extrabold text-transparent md:text-2xl">
              HumanityCare
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  pathname === link.href
                    ? "bg-[rgba(25,167,81,0.12)] text-[var(--heading-green)] shadow-sm"
                    : "text-[var(--text-strong)]/80 hover:bg-white/70 hover:text-[var(--heading-green)]"
                }`}
              >
                <span className="text-base text-[var(--action-green)]">{iconMap[link.href] ?? <FiHome />}</span>
                {link.label}
              </Link>
            ))}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="rounded-full border border-[rgba(25,167,81,0.18)] bg-white/70 px-4 py-2 font-medium text-[var(--action-green)] transition-all hover:-translate-y-0.5 hover:bg-[var(--action-green)] hover:text-white cursor-pointer"
              >
                تسجيل الخروج
              </button>
            )}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden rounded-2xl border border-white/70 bg-white/80 p-2 text-[var(--text-strong)] shadow-sm cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/70 bg-white/85 px-4 py-4 shadow-[0_18px_40px_rgba(15,138,68,0.08)] backdrop-blur-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors ${
                  pathname === link.href ? "bg-[rgba(25,167,81,0.12)] font-semibold text-[var(--heading-green)]" : "text-[var(--text-strong)]/80 hover:bg-white"
                }`}
              >
                <span className="text-[var(--action-green)]">{iconMap[link.href] ?? <FiHome />}</span>
                {link.label}
              </Link>
            ))}
            {isLoggedIn && (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="rounded-2xl bg-[rgba(25,167,81,0.12)] px-4 py-3 text-right font-medium text-[var(--action-green)] cursor-pointer"
              >
                تسجيل الخروج
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}