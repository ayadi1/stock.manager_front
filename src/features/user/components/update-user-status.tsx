"use client";

import { Button } from "@/components/ui/button";
import confirmAlert from "@/core/utils/confirm-alert";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useToggleUser } from "../hooks";

interface Props {
  userId: string;
  isActive: boolean;
}

export default function UpdateUserStatus(props: Props) {
  const { userId, isActive } = props;
  const t = useTranslations();

  const { mutate, isPending } = useToggleUser();

  const handleToggleStatus = async () => {
    const newStatus = !isActive;
    const statusKey = newStatus ? "users.activate" : "users.deactivate";

    const result = await confirmAlert({
      title: t(statusKey, {
        defaultValue: newStatus ? "Activate User" : "Deactivate User",
      }),
      message: t("users.confirmStatusChange", {
        defaultValue: `Are you sure you want to ${newStatus ? "activate" : "deactivate"} this user?`,
      }),
      icon: "question",
      t,
    });

    if (result.isConfirmed) {
      mutate(
        { id: userId, isActive: newStatus },
        {
          onSuccess: () => {
            toast.success(
              t("users.statusUpdated", {
                defaultValue: `User ${newStatus ? "activated" : "deactivated"} successfully`,
              }),
            );
          },
          onError: (error: unknown) => {
            const errorMessage =
              error &&
              typeof error === "object" &&
              "response" in error &&
              error.response &&
              typeof error.response === "object" &&
              "data" in error.response &&
              error.response.data &&
              typeof error.response.data === "object" &&
              "message" in error.response.data &&
              typeof error.response.data.message === "string"
                ? error.response.data.message
                : t("users.statusUpdateFailed", {
                    defaultValue: "Failed to update user status",
                  });

            toast.error(errorMessage);
          },
        },
      );
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggleStatus}
      disabled={isPending}
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors ${
        isActive
          ? "bg-green-50 text-green-700 hover:bg-green-100"
          : "bg-red-50 text-red-700 hover:bg-red-100"
      }`}
    >
      {isPending ? (
        <>
          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
          {t("common.loading", { defaultValue: "Loading..." })}
        </>
      ) : (
        <>
          {isActive
            ? t("users.active", { defaultValue: "Active" })
            : t("users.inactive", { defaultValue: "Inactive" })}
        </>
      )}
    </Button>
  );
}
