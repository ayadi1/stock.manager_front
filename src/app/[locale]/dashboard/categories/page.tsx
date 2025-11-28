import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import CategoriesPage from "@/features/categories/categories-page";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Categories({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CategoriesPage />;
}
