"use client";

import PageHeader from "@/core/components/PageHeader";
import EstimateForm from "@/features/estimate/components/estimate-form";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateEstimatePage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/estimates");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("estimates.addEstimate")}
        description={t("estimates.addEstimateDescription")}
      />

      <EstimateForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
