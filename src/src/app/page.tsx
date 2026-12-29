"use client";

import Link from "next/link";
import {
  UtensilsCrossed,
  Brain,
  ShieldCheck,
  CreditCard,
  BarChart3,
  QrCode,
  ArrowLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      {/* Theme Toggle - Fixed Top Right */}
      <div className="fixed top-4 left-4 z-50">
        <ThemeToggle />
      </div>

      {/* Hero */}
      <header className="max-w-5xl mx-auto px-4 pt-16 pb-16 text-center">
        <div className="w-20 h-20 rounded-2xl bg-emerald-600 flex items-center justify-center mx-auto mb-6">
          <UtensilsCrossed className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-foreground dark:text-white mb-2">
          اسمارت کف
        </h1>
        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-3">
          دانشگاه صنعتی اصفهان
        </p>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          سامانه هوشمند مدیریت و رزرو غذای دانشگاهی. رزرو آسان، پرداخت سریع،
          پیشنهاد هوشمند غذا با هوش مصنوعی.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
          >
            ورود به سامانه
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link
            href="/student"
            className="inline-flex items-center gap-2 border border-border dark:border-gray-600 text-foreground dark:text-muted-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted dark:hover:bg-muted transition-colors"
          >
            پنل دانشجو
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 border border-border dark:border-gray-600 text-foreground dark:text-muted-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted dark:hover:bg-muted transition-colors"
          >
            پنل مدیریت
          </Link>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-center text-foreground dark:text-white mb-8">
          امکانات سامانه
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: UtensilsCrossed,
              title: "رزرو آنلاین غذا",
              desc: "رزرو سریع غذا با انتخاب وعده و اندازه پرس",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
            {
              icon: Brain,
              title: "پیشنهاد هوشمند",
              desc: "پیشنهاد غذا بر اساس سلیقه و سابقه سفارشات",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
            {
              icon: CreditCard,
              title: "پرداخت آنلاین",
              desc: "شارژ کیف پول و پرداخت امن و سریع",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
            {
              icon: QrCode,
              title: "تحویل با QR Code",
              desc: "دریافت کد QR برای تحویل آسان غذا در سلف",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
            {
              icon: BarChart3,
              title: "آمار و گزارشات",
              desc: "داشبورد مدیریتی با نمودارهای جامع",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
            {
              icon: ShieldCheck,
              title: "مدیریت قوانین",
              desc: "تعیین محدودیت‌ها و قوانین رزرو توسط مدیر",
              color: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground dark:text-white mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6">
        <p className="text-center text-xs text-muted-foreground">
          سامانه هوشمند رزرو غذا - اسمارت کف © ۱۴۰۴
        </p>
      </footer>
    </div>
  );
}
