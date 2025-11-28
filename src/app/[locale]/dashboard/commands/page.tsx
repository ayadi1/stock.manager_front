import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import { CommandsPage } from "@/features/command";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Commands({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="command" action="view">
      <CommandsPage />
    </ServerProtectedPage>
  );
}
