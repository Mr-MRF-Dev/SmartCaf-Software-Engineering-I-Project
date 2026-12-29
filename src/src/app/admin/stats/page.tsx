"use client";

import { BarChart3, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { mockDailyStats, formatPrice } from "@/lib/mock-data";

const ordersChartConfig = {
  totalOrders: {
    label: "کل سفارشات",
    color: "var(--chart-1)",
  },
  breakfastOrders: {
    label: "صبحانه",
    color: "var(--chart-2)",
  },
  lunchOrders: {
    label: "ناهار",
    color: "var(--chart-3)",
  },
  dinnerOrders: {
    label: "شام",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export default function StatsPage() {
  const totalOrders = mockDailyStats.reduce((a, b) => a + b.totalOrders, 0);
  const totalRevenue = mockDailyStats.reduce((a, b) => a + b.totalRevenue, 0);
  const totalCancelled = mockDailyStats.reduce(
    (a, b) => a + b.cancelledOrders,
    0,
  );
  const avgOrders = Math.round(totalOrders / mockDailyStats.length);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground dark:text-white">
          آمار و گزارشات
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          نمای کلی از عملکرد سامانه در هفته اخیر
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800">
          <CardContent className="pt-4 pb-3 px-4">
            <p className="text-xs text-emerald-600 dark:text-emerald-400">
              کل سفارشات
            </p>
            <p className="text-2xl font-bold text-emerald-800 dark:text-emerald-300 mt-1">
              {totalOrders.toLocaleString("fa-IR")}
            </p>
            <p className="text-xs text-emerald-500 mt-1">در ۷ روز اخیر</p>
          </CardContent>
        </Card>

        <Card className="bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800">
          <CardContent className="pt-4 pb-3 px-4">
            <p className="text-xs text-emerald-600 dark:text-emerald-400">
              کل درآمد
            </p>
            <p className="text-xl font-bold text-emerald-800 dark:text-emerald-300 mt-1">
              {formatPrice(totalRevenue)}
            </p>
            <p className="text-xs text-emerald-500 mt-1">در ۷ روز اخیر</p>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800">
          <CardContent className="pt-4 pb-3 px-4">
            <p className="text-xs text-amber-600 dark:text-amber-400">
              میانگین سفارش روزانه
            </p>
            <p className="text-2xl font-bold text-amber-800 dark:text-amber-300 mt-1">
              {avgOrders.toLocaleString("fa-IR")}
            </p>
            <p className="text-xs text-amber-500 mt-1">سفارش در روز</p>
          </CardContent>
        </Card>

        <Card className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
          <CardContent className="pt-4 pb-3 px-4">
            <p className="text-xs text-red-600 dark:text-red-400">لغو شده‌ها</p>
            <p className="text-2xl font-bold text-red-800 dark:text-red-300 mt-1">
              {totalCancelled.toLocaleString("fa-IR")}
            </p>
            <p className="text-xs text-red-500 mt-1">
              {((totalCancelled / totalOrders) * 100).toFixed(1)}% از کل
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Orders Bar Chart */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            نمودار سفارشات ۷ روز اخیر
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={ordersChartConfig} className="h-64 w-full">
            <BarChart
              data={mockDailyStats.map((s) => ({
                date: s.date.slice(-5),
                breakfastOrders: s.breakfastOrders,
                lunchOrders: s.lunchOrders,
                dinnerOrders: s.dinnerOrders,
              }))}
              margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="breakfastOrders"
                fill="var(--color-breakfastOrders)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="lunchOrders"
                fill="var(--color-lunchOrders)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="dinnerOrders"
                fill="var(--color-dinnerOrders)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            جزئیات روزانه
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>تاریخ</TableHead>
                <TableHead>صبحانه</TableHead>
                <TableHead>ناهار</TableHead>
                <TableHead>شام</TableHead>
                <TableHead>کل سفارشات</TableHead>
                <TableHead>لغو شده</TableHead>
                <TableHead>درآمد</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDailyStats.map((stat) => (
                <TableRow key={stat.date}>
                  <TableCell className="font-medium">{stat.date}</TableCell>
                  <TableCell>{stat.breakfastOrders}</TableCell>
                  <TableCell>{stat.lunchOrders}</TableCell>
                  <TableCell>{stat.dinnerOrders}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{stat.totalOrders}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="destructive" className="text-xs">
                      {stat.cancelledOrders}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-emerald-700">
                    {formatPrice(stat.totalRevenue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
