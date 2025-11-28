"use client";

import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/core/components/PageHeader";
import { UserForm, useUser } from "@/features/user";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function EditUserPage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;

  const { data: userData, isLoading, error } = useUser(userId);

  const handleCancel = useCallback(() => {
    router.push("/dashboard/users");
  }, [router]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("users.editUser")}
          description={t("users.editUserDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-center">{t("common.loading")}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !userData?.success || !userData.data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("users.editUser")}
          description={t("users.editUserDescription")}
        />
        <Card>
          <CardContent className="p-6">
            <div className="text-destructive text-center">
              {t("users.loadError")}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("users.editUser")}
        description={t("users.editUserDescription")}
      />

      <UserForm
        mode="edit"
        initialData={userData.data}
        onCancel={handleCancel}
      />
    </div>
  );
}
