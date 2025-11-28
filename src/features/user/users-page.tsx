"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PageHeader from "@/core/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { UserList } from "./components";
import { CanCreate } from "@/components/PermissionWrapper";

export default function UsersPage() {
  const t = useTranslations("users");
  const router = useRouter();

  const handleCreateUser = () => {
    router.push("/dashboard/users/create");
  };

  const handleEditUser = (userId: string) => {
    router.push(`/dashboard/users/${userId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")}>
        <CanCreate resource="user">
          <Button onClick={handleCreateUser}>
            <Plus className="mr-2 h-4 w-4" />
            {t("addUser")}
          </Button>
        </CanCreate>
      </PageHeader>

      <UserList onCreateUser={handleCreateUser} onEditUser={handleEditUser} />
    </div>
  );
}
