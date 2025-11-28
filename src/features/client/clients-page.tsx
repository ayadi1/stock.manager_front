"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ClientList from "./components/client-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function ClientsPage() {
  const t = useTranslations("clients");
  const router = useRouter();

  const handleCreateClient = () => {
    router.push("/dashboard/clients/create");
  };

  const handleEditClient = (clientId: string) => {
    router.push(`/dashboard/clients/${clientId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="client">
          <Button onClick={handleCreateClient}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addClient")}
          </Button>
        </CanCreate>
      </PageHeader>

      <ClientList
        onCreateClient={handleCreateClient}
        onEditClient={handleEditClient}
      />
    </div>
  );
}
