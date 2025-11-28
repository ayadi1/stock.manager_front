"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import {
  CommandForm,
  useCommand
} from "@/features/command";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";

export default function EditCommandPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const commandId = params.id as string;

  const { data: commandData, isLoading, error } = useCommand(commandId);

  const handleCancel = () => {
    router.push("/dashboard/commands");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("commands.editCommand")}
          description={t("commands.editCommandDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !commandData?.success || !commandData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("commands.editCommand")}
          description={t("commands.editCommandDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("commands.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("commands.editCommand")}
        description={t("commands.editCommandDescription")}
      />

      <CommandForm
        mode="edit"
        initialData={commandData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
