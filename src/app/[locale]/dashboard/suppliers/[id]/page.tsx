"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import { SupplierForm, useSupplier } from "@/features/supplier";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";

export default function EditSupplierPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const supplierId = params.id as string;

  const { data: supplierData, isLoading, error } = useSupplier(supplierId);

  const handleCancel = () => {
    router.push("/dashboard/suppliers");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("suppliers.editSupplier")}
          description={t("suppliers.editSupplierDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !supplierData?.success || !supplierData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("suppliers.editSupplier")}
          description={t("suppliers.editSupplierDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("suppliers.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("suppliers.editSupplier")}
        description={t("suppliers.editSupplierDescription")}
      />

      <SupplierForm
        mode="edit"
        initialData={supplierData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
