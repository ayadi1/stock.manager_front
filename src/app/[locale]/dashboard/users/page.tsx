import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { ServerProtectedPage } from "@/components/ServerProtectedPage";
import UsersPage from "@/features/user/users-page";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Products({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="user" action="view">
      <UsersPage />
    </ServerProtectedPage>
  );
}
