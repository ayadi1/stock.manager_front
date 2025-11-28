"use client";

import { routing, type Locale } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { useTransition } from "react";

export default function LanguageSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const changeLanguage = (newLocale: Locale) => {
    startTransition(() => {
      // Remove the current locale from pathname
      const pathWithoutLocale = pathname.replace(`/${locale}`, "");
      // Add the new locale
      const newPath = `/${newLocale}${pathWithoutLocale}`;
      router.push(newPath);
    });
  };

  const getLanguageLabel = (locale: Locale) => {
    const labels = {
      en: "English",
      fr: "Français",
      ar: "العربية",
    };
    return labels[locale];
  };

  return (
    <div className="relative">
      <select
        value={locale}
        onChange={(e) => changeLanguage(e.target.value as Locale)}
        disabled={isPending}
        className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none disabled:opacity-50"
        aria-label={t("language")}
      >
        {routing.locales.map((lang) => (
          <option key={lang} value={lang}>
            {getLanguageLabel(lang)}
          </option>
        ))}
      </select>
    </div>
  );
}
