"use client";

import PageHeader from "@/core/components/PageHeader";
import { StoreForm } from "@/features/store";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export default function CreateStorePage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = useCallback(() => {
    router.push("/dashboard/stores");
  }, [router]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("stores.addStore")}
        description={t("stores.addStoreDescription")}
      />

      <StoreForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
