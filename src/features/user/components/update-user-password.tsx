"use client";

import ControlPasswordInput from "@/components/reac-hook-form/control-password-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useManageDialog from "@/core/utils/use-manage-dialog";
import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useUpdateUserPassword } from "../hooks";
import type { UpdateUserPasswordRequestDto } from "../types/user.types";

type Props = {
  userId: string;
};

export default function UpdateUserPassword(props: Props) {
  const { userId } = props;
  const { handleCloseDialog, handleOpenDialog, open } = useManageDialog();
  const t = useTranslations("password");

  const form = useForm<UpdateUserPasswordRequestDto>({
    defaultValues: {
      id: userId,
      newPassword: "",
    },
  });

  const { mutate, isPending } = useUpdateUserPassword(form.setError);

  const handleSave = (values: UpdateUserPasswordRequestDto) => {
    mutate(values, {
      onSuccess: () => {
        toast.success("Password updated successfully");
      },
      onError: () => {
        toast.error("Failed to update password");
      },
    });
  };

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={open ? handleCloseDialog : handleOpenDialog}
      >
        <DialogTrigger asChild>
          <Button disabled={isPending} variant="outline" size="icon">
            <Lock />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-5xl">
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(handleSave)}>
              <DialogHeader>
                <DialogTitle>{t("title")}</DialogTitle>
              </DialogHeader>
              <div className="max-h-[60vh] overflow-y-auto py-4">
                <ControlPasswordInput
                  control={form.control}
                  name="newPassword"
                  label={t("newPassword")}
                  placeholder={t("newPasswordPlaceholder")}
                />
              </div>
              <DialogFooter className="sm:justify-start">
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Saving..." : "Save"}
                </Button>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    Close
                  </Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </>
  );
}
