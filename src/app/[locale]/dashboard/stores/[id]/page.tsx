"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import { StoreForm, useStore } from "@/features/store";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function EditStorePage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const storeId = params.id as string;

  const { data: storeData, isLoading, error } = useStore(storeId);

  const handleCancel = useCallback(() => {
    router.push("/dashboard/stores");
  }, [router]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("stores.editStore")}
          description={t("stores.editStoreDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !storeData?.success || !storeData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("stores.editStore")}
          description={t("stores.editStoreDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("stores.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("stores.editStore")}
        description={t("stores.editStoreDescription")}
      />

      <StoreForm
        mode="edit"
        initialData={storeData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
