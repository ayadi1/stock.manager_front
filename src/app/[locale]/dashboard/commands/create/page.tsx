"use client";

import PageHeader from "@/core/components/PageHeader";
import {
  CommandForm
} from "@/features/command";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateCommandPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/commands");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("commands.addCommand")}
        description={t("commands.addCommandDescription")}
      />

      <CommandForm
        mode="create"
        onCancel={handleCancel}
      />
    </div>
  );
}
