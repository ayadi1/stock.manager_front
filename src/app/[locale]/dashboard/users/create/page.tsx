"use client";

import PageHeader from "@/core/components/PageHeader";
import { UserForm } from "@/features/user";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function CreateUserPage() {
  const t = useTranslations();
  const router = useRouter();

  const handleCancel = () => {
    router.push("/dashboard/users");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("users.addUser")}
        description={t("users.addUserDescription")}
      />

      <UserForm mode="create" onCancel={handleCancel} />
    </div>
  );
}
