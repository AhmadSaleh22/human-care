import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "HumanityCare | منصة إدارة المخيمات الإنسانية",
  description: "منصة متكاملة لإدارة المخيمات وتوزيع الموارد والتبرعات بشفافية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full bg-[var(--bg-mint)]">
      <body className={`${tajawal.className} h-full bg-[var(--bg-mint)] text-[var(--text-strong)] antialiased`}>
        <Navbar />
        <main className="relative min-h-screen overflow-hidden pt-20">{children}</main>
      </body>
    </html>
  );
}