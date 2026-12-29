"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UtensilsCrossed,
  BarChart3,
  Package,
  Calculator,
  ShieldCheck,
  LogOut,
  Settings,
  Headset,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockUsers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const adminNav = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/menu", label: "برنامه غذایی", icon: UtensilsCrossed },
  { href: "/admin/stats", label: "آمار و گزارشات", icon: BarChart3 },
  { href: "/admin/inventory", label: "انبارداری", icon: Package },
  { href: "/admin/accounting", label: "حسابداری", icon: Calculator },
  { href: "/admin/rules", label: "قوانین و محدودیت‌ها", icon: ShieldCheck },
  { href: "/admin/support", label: "پشتیبانی", icon: Headset },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const user = mockUsers[1]; // admin

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-emerald-700 dark:bg-emerald-600 flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground leading-tight">
                  پنل مدیریت اسمارت کف
                </span>
                <span className="text-xs text-muted-foreground">
                  دانشگاه صنعتی اصفهان
                </span>
              </div>
            </Link>

            {/* User Info */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 text-sm">
                  م
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm text-muted-foreground">
                {user.name}
              </span>
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="border-t border-border overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center gap-1 py-1.5">
              {adminNav.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "gap-1.5 whitespace-nowrap text-sm",
                        isActive
                          ? "bg-emerald-700 dark:bg-emerald-600 text-white hover:bg-emerald-800 dark:hover:bg-emerald-500"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted",
                      )}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
          <div className="flex items-center text-xs text-muted-foreground">
            <Settings className="w-3 h-3 ml-1" />
            <span>پنل مدیریت</span>
            <span className="mx-1">/</span>
            <span className="text-foreground font-medium">
              {adminNav.find(
                (n) =>
                  pathname === n.href ||
                  (n.href !== "/admin" && pathname.startsWith(n.href)),
              )?.label || "داشبورد"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-xs text-muted-foreground">
          <p>پنل مدیریت سامانه اسمارت کف © ۱۴۰۴</p>
        </div>
      </footer>
    </div>
  );
}
