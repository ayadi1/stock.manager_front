import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

type SearchParams = {
  error?: string;
};

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const t = await getTranslations("auth");
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            {t("error.title")}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {t("error.description")}
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-4">
            <div className="text-sm text-red-700">
              {t("error.message", { error })}
            </div>
          </div>
        )}

        <div className="mt-8 space-y-6">
          <Link href="/auth/signin">
            <Button className="group relative flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none">
              {t("error.tryAgain")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
