"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import ProductForm from "@/features/products/components/product-form";
import {
  useProduct
} from "@/features/products/hooks/useProducts";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function EditProductPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const { data: productData, isLoading, error } = useProduct(productId);

  const handleCancel = useCallback(() => {
    router.push("/dashboard/products");
  }, [router]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("products.editProduct")}
          description={t("products.editProductDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !productData?.success || !productData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("products.editProduct")}
          description={t("products.editProductDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("products.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("products.editProduct")}
        description={t("products.editProductDescription")}
      />

      <ProductForm
        mode="edit"
        initialData={productData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
