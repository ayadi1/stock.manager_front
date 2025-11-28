import { auth } from "@/server/auth";
import Logout from "@/components/logout";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import Navigation from "@/components/Navigation";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function ProtectedPage({ params }: Props) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  const session = await auth();
  const t = await getTranslations("navigation");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
      <Navigation />
      <main className="flex flex-col items-center justify-center p-8 text-white">
        <h1 className="text-2xl font-bold">{t("dashboard")}</h1>
        <p className="mt-4">You must be logged in to view this page.</p>
        <pre className="mt-4 rounded bg-black/20 p-4 text-sm">
          {JSON.stringify(session?.user, null, 2)}
        </pre>
        {/* logout button */}
        <div className="mt-6">
          <Logout />
        </div>
      </main>
    </div>
  );
}
