"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import EstimateList from "./components/estimate-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function EstimatesPage() {
  const t = useTranslations("estimates");
  const router = useRouter();

  const handleCreateEstimate = () => {
    router.push("/dashboard/estimates/create");
  };

  const handleEditEstimate = (estimateId: string) => {
    router.push(`/dashboard/estimates/${estimateId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="estimate">
          <Button onClick={handleCreateEstimate}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addEstimate")}
          </Button>
        </CanCreate>
      </PageHeader>

      <EstimateList
        onCreateEstimate={handleCreateEstimate}
        onEditEstimate={handleEditEstimate}
      />
    </div>
  );
}
