"use client";

import PageHeader from "@/core/components/PageHeader";
import { SupplierForm } from "@/features/supplier";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export default function CreateSupplierPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = useCallback(() => {
    router.push("/dashboard/suppliers");
  }, [router]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("suppliers.addSupplier")}
        description={t("suppliers.addSupplierDescription")}
      />

      <SupplierForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
