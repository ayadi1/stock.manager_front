"use client";

import PageHeader from "@/core/components/PageHeader";
import { BillForm } from "@/features/bill";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateBillPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/bills");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("bills.addBill")}
        description={t("bills.addBillDescription")}
      />

      <BillForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
