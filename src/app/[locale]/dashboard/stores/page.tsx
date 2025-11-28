import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { StoresPage } from "@/features/store";
import { type Locale } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Stores({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="store" action="view">
      <StoresPage />
    </ServerProtectedPage>
  );
}
