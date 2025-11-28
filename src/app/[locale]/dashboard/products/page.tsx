import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import ProductsPage from "@/features/products/products-page";
import { ServerProtectedPage } from "@/components/ServerProtectedPage";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Products({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServerProtectedPage resource="product" action="view">
      <ProductsPage />
    </ServerProtectedPage>
  );
}
