import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { SuppliersPage } from "@/features/supplier";
import { type Locale } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Suppliers({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="supplier" action="view">
      <SuppliersPage />
    </ServerProtectedPage>
  );
}
