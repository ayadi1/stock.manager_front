import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { ClientsPage } from "@/features/client";
import { type Locale } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Clients({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="client" action="view">
      <ClientsPage />
    </ServerProtectedPage>
  );
}
