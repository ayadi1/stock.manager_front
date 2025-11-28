"use client";

import PageHeader from "@/core/components/PageHeader";
import ProductForm from "@/features/products/components/product-form";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateProductPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/products");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("products.addProduct")}
        description={t("products.addProductDescription")}
      />

      <ProductForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
