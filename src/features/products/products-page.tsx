"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ProductList from "./components/product-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function ProductsPage() {
  const t = useTranslations("products");
  const router = useRouter();

  const handleCreateProduct = () => {
    router.push("/dashboard/products/create");
  };

  const handleEditProduct = (productId: string) => {
    router.push(`/dashboard/products/${productId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="product">
          <Button onClick={handleCreateProduct}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addProduct")}
          </Button>
        </CanCreate>
      </PageHeader>

      <ProductList
        onCreateProduct={handleCreateProduct}
        onEditProduct={handleEditProduct}
      />
    </div>
  );
}
