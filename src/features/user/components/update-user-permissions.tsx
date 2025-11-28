import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import useManageDialog from "@/core/utils/use-manage-dialog";
import { Key } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  PERMISSIONS,
  type PERMISSIONS as PermissionType,
} from "../enum/permissions";
import { useUpdateUserPermissions, useUser } from "../hooks";

type Props = {
  userId: string;
};

export default function UpdateUserPermissions(props: Props) {
  const { userId } = props;
  const { mutate, isPending } = useUpdateUserPermissions();
  const { handleCloseDialog, handleOpenDialog, open } = useManageDialog();
  const { data: user, isLoading: isUserLoading } = useUser(userId, open);
  const t = useTranslations("permissions");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  // Initialize selected permissions when user data loads
  useEffect(() => {
    if (user?.data?.permissions) {
      setSelectedPermissions(user.data.permissions);
    }
  }, [user?.data?.permissions]);

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setSelectedPermissions((prev) => {
      if (checked) {
        return [...prev, permission];
      } else {
        return prev.filter((p) => p !== permission);
      }
    });
  };

  const handleSave = () => {
    mutate(
      { id: userId, permissions: selectedPermissions },
      {
        onSuccess: () => {
          toast.success("Permissions updated successfully");
        },
        onError: () => {
          toast.error("Failed to update permissions");
        },
      },
    );
  };

  if (isUserLoading) {
    return (
      <Button disabled variant="outline" size="icon">
        <Key />
      </Button>
    );
  }

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={open ? handleCloseDialog : handleOpenDialog}
      >
        <DialogTrigger asChild>
          <Button disabled={isPending} variant="outline" size="icon">
            <Key />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>{t("title")}</DialogTitle>
            <DialogDescription>{t("description")}</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto p-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PERMISSIONS.map((permissionGroup, index) => {
                const groupKey = Object.keys(permissionGroup)[0];
                if (!groupKey) return null;

                const permissions = permissionGroup[groupKey];
                if (!permissions) return null;

                const groupTitle = groupKey.replace("permissions.", "");

                return (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{t(groupTitle)}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {permissions.map((permission: PermissionType) => (
                        <div
                          key={permission.key}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={permission.key}
                            checked={selectedPermissions.includes(
                              permission.key,
                            )}
                            onCheckedChange={(checked) =>
                              handlePermissionChange(
                                permission.key,
                                checked as boolean,
                              )
                            }
                          />
                          <Label
                            htmlFor={permission.key}
                            className="cursor-pointer text-sm font-normal"
                          >
                            {t(permission.i18nKey.replace("permissions.", ""))}
                          </Label>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          <DialogFooter className="sm:justify-start">
            <Button onClick={handleSave} disabled={isPending}>
              {isPending ? "Saving..." : "Save"}
            </Button>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
