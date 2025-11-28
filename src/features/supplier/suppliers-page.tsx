"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import SupplierList from "./components/supplier-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function SuppliersPage() {
  const t = useTranslations("suppliers");
  const router = useRouter();

  const handleCreateSupplier = () => {
    router.push("/dashboard/suppliers/create");
  };

  const handleEditSupplier = (supplierId: string) => {
    router.push(`/dashboard/suppliers/${supplierId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="supplier">
          <Button onClick={handleCreateSupplier}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addSupplier")}
          </Button>
        </CanCreate>
      </PageHeader>

      <SupplierList
        onCreateSupplier={handleCreateSupplier}
        onEditSupplier={handleEditSupplier}
      />
    </div>
  );
}
