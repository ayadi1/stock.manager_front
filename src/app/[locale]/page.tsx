import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();

  // If user is authenticated, redirect to dashboard
  if (session) {
    redirect(`/${locale}/dashboard`);
  }

  const t = await getTranslations("stockManager");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c]">
      <main className="flex flex-col items-center justify-center p-8 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold">{t("title")}</h1>
          <p className="mb-8 text-xl text-gray-300">{t("description")}</p>

          <div className="mt-8">
            <a
              href={`/${locale}/auth/signin`}
              className="bg-primary text-primary-foreground ring-offset-background hover:bg-primary/90 focus-visible:ring-ring inline-flex items-center justify-center rounded-md px-8 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              Sign In to Dashboard
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
