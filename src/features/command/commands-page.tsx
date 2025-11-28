"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CommandList from "./components/command-list";
import { CanCreate } from "@/components/PermissionWrapper";

export default function CommandsPage() {
  const t = useTranslations("commands");
  const router = useRouter();

  const handleCreateCommand = () => {
    router.push("/dashboard/commands/create");
  };

  const handleEditCommand = (commandId: string) => {
    router.push(`/dashboard/commands/${commandId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="command">
          <Button onClick={handleCreateCommand}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addCommand")}
          </Button>
        </CanCreate>
      </PageHeader>

      <CommandList
        onCreateCommand={handleCreateCommand}
        onEditCommand={handleEditCommand}
      />
    </div>
  );
}
