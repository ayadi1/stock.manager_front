"use client";

import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === `/${locale}${path}` || pathname === path;
  };

  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link
              href={`/${locale}`}
              className={`text-sm font-medium ${
                isActive("/")
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t("home")}
            </Link>
            <Link
              href={`/${locale}/products`}
              className={`text-sm font-medium ${
                isActive("/products")
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t("products")}
            </Link>
            <Link
              href={`/${locale}/categories`}
              className={`text-sm font-medium ${
                isActive("/categories")
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t("categories")}
            </Link>
            <Link
              href={`/${locale}/protected`}
              className={`text-sm font-medium ${
                isActive("/protected")
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t("dashboard")}
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
