import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import DashboardLayout from "@/core/components/DashboardLayout";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
};

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DashboardLayout>{children}</DashboardLayout>;
}
