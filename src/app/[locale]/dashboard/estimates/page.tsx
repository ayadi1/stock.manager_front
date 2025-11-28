import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import EstimatesPage from "@/features/estimate/estimates-page";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Estimates({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="estimate" action="view">
      <EstimatesPage />
    </ServerProtectedPage>
  );
}
