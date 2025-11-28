"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import { ClientForm, useClient } from "@/features/client";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function EditClientPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const clientId = params.id as string;

  const { data: clientData, isLoading, error } = useClient(clientId);

  const handleCancel = useCallback(() => {
    router.push("/dashboard/clients");
  }, [router]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("clients.editClient")}
          description={t("clients.editClientDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !clientData?.success || !clientData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("clients.editClient")}
          description={t("clients.editClientDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("clients.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("clients.editClient")}
        description={t("clients.editClientDescription")}
      />

      <ClientForm
        mode="edit"
        initialData={clientData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
