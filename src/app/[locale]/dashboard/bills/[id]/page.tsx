"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import {
  BillForm,
  BillStatus,
  BillStatusBadge,
  useBill,
  useDownloadBillPdf,
} from "@/features/bill";
import BillStatusDropdown from "@/features/bill/components/bill-status-dropdown";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function EditBillPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const billId = params.id as string;

  const { data: billData, isLoading, error } = useBill(billId);

  const downloadPdf = useDownloadBillPdf();

  // In your component
  const handleDownload = () => {
    downloadPdf.mutate(billId, {
      onSuccess: () => {
        toast.success("PDF downloaded successfully");
      },
      onError: () => {
        toast.error("Failed to download PDF");
      },
    });
  };

  const handleCancel = () => {
    router.push("/dashboard/bills");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("bills.editBill")}
          description={t("bills.editBillDescription")}
        />

        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !billData?.success || !billData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("bills.editBill")}
          description={t("bills.editBillDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("bills.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <div className="flex items-center gap-2 space-x-2">
            {t("bills.editBill")}
            {billData.data && <BillStatusBadge status={billData.data.status} />}
          </div>
        }
        description={t("bills.editBillDescription")}
      >
        {billData.data && <BillStatusDropdown bill={billData.data} />}
        <Button type="button" onClick={handleDownload}>
          {t("bills.downloadPdf")}
        </Button>
      </PageHeader>

      <BillForm
        mode="edit"
        initialData={billData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
