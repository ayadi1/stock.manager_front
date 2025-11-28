"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import StoreList from "./components/store-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function StoresPage() {
  const t = useTranslations("stores");
  const router = useRouter();

  const handleCreateStore = () => {
    router.push("/dashboard/stores/create");
  };

  const handleEditStore = (storeId: string) => {
    router.push(`/dashboard/stores/${storeId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="store">
          <Button onClick={handleCreateStore}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addStore")}
          </Button>
        </CanCreate>
      </PageHeader>

      <StoreList
        onCreateStore={handleCreateStore}
        onEditStore={handleEditStore}
      />
    </div>
  );
}
