"use client";

import { useTranslations } from "next-intl";
import PageHeader from "@/core/components/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Package, Tags, ShoppingCart, BarChart3 } from "lucide-react";

export default function DashboardPage() {
  const t = useTranslations("dashboard");

  const stats = [
    {
      title: t("totalProducts"),
      value: "1,234",
      description: t("totalProductsDesc"),
      icon: Package,
    },
    {
      title: t("totalCategories"),
      value: "23",
      description: t("totalCategoriesDesc"),
      icon: Tags,
    },
    {
      title: t("totalOrders"),
      value: "456",
      description: t("totalOrdersDesc"),
      icon: ShoppingCart,
    },
    {
      title: t("totalRevenue"),
      value: "$12,345",
      description: t("totalRevenueDesc"),
      icon: BarChart3,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="text-muted-foreground h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-muted-foreground text-xs">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t("overview")}</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="text-muted-foreground flex h-[300px] items-center justify-center">
              {t("chartPlaceholder")}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>{t("recentActivity")}</CardTitle>
            <CardDescription>{t("recentActivityDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="mr-2 h-2 w-2 rounded-full bg-blue-500" />
                  <div className="text-sm">
                    {t("activityItem", { number: i })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
