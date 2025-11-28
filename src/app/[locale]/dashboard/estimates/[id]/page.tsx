"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import {
  EstimateToBillButton,
  useDownloadEstimatePdf,
  useEstimate,
  ValidateEstimateButton,
} from "@/features/estimate";
import EstimateForm from "@/features/estimate/components/estimate-form";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function EditEstimatePage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const estimateId = params.id as string;

  const { data: estimateData, isLoading, error } = useEstimate(estimateId);

  const downloadPdf = useDownloadEstimatePdf();

  // In your component
  const handleDownload = () => {
    downloadPdf.mutate(estimateId, {
      onSuccess: () => {
        toast.success("PDF downloaded successfully");
      },
      onError: () => {
        toast.error("Failed to download PDF");
      },
    });
  };

  const handleCancel = () => {
    router.push("/dashboard/estimates");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("estimates.editEstimate")}
          description={t("estimates.editEstimateDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !estimateData?.success || !estimateData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("estimates.editEstimate")}
          description={t("estimates.editEstimateDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("estimates.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("estimates.editEstimate")}
        description={t("estimates.editEstimateDescription")}
      >
        {estimateData.data.isValidated ? (
          <EstimateToBillButton estimateId={estimateId} />
        ) : (
          <ValidateEstimateButton estimateId={estimateId} />
        )}
        <Button type="button" onClick={handleDownload}>
          {t("bills.downloadPdf")}
        </Button>
      </PageHeader>

      <EstimateForm
        mode="edit"
        initialData={estimateData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
