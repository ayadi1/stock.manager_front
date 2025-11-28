"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import BillList from "./components/bill-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function BillsPage() {
  const t = useTranslations("bills");
  const router = useRouter();

  const handleCreateBill = () => {
    router.push("/dashboard/bills/create");
  };

  const handleEditBill = (billId: string) => {
    router.push(`/dashboard/bills/${billId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="bill">
          <Button onClick={handleCreateBill}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addBill")}
          </Button>
        </CanCreate>
      </PageHeader>

      <BillList onCreateBill={handleCreateBill} onEditBill={handleEditBill} />
    </div>
  );
}
