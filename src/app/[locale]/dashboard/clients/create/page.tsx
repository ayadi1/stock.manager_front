"use client";

import PageHeader from "@/core/components/PageHeader";
import { ClientForm } from "@/features/client";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateClientPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/clients");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("clients.addClient")}
        description={t("clients.addClientDescription")}
      />

      <ClientForm
        mode="create"
        onCancel={handleCancel}
      />
    </div>
  );
}
