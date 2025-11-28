import { signIn } from "@/server/auth";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

type SearchParams = {
  callbackUrl?: string;
  error?: string;
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const t = await getTranslations("auth");
  const { callbackUrl, error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            {t("signIn.title")}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {t("signIn.description")}
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-4">
            <div className="text-sm text-red-700">
              {t("signIn.error", { error })}
            </div>
          </div>
        )}

        <form
          action={async () => {
            "use server";
            await signIn("keycloak", {
              redirectTo: callbackUrl ?? "/",
            });
          }}
          className="mt-8 space-y-6"
        >
          <Button
            type="submit"
            className="group relative flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none"
          >
            {t("signIn.button")}
          </Button>
        </form>
      </div>
    </div>
  );
}
