import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { BillsPage } from "@/features/bill";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Bills({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="bill" action="view">
      <BillsPage />
    </ServerProtectedPage>
  );
}
