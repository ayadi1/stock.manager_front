"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useTranslations, useLocale } from "next-intl";
import { useSession } from "@/lib/hooks/useSession";

export default function UnauthorizedPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const t = useTranslations("auth");
  const locale = useLocale();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
        <div className="mb-4">
          <svg
            className="mx-auto h-12 w-12 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {t("unauthorized")}
        </h1>

        <p className="mb-6 text-gray-600">{t("unauthorizedMessage")}</p>

        {session?.user && (
          <div className="mb-4 rounded bg-gray-100 p-3">
            <p className="text-sm text-gray-700">
              <strong>User:</strong> {session.user.email}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Roles:</strong>{" "}
              {session.user.roles?.join(", ") || "No roles assigned"}
            </p>
          </div>
        )}

        <div className="flex justify-center gap-4">
          <Button onClick={() => router.back()}>Go Back</Button>

          <Button onClick={() => router.push(`/${locale}`)} variant="secondary">
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
