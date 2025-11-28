import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import DashboardPage from "@/features/dashboard/DashboardPage";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Dashboard({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DashboardPage />;
}
