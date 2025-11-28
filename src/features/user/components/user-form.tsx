"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateUser, useUpdateUser } from "../hooks";
import {
  createUserRequestSchema,
  updateUserRequestSchema,
  type CreateUserRequest,
  type UpdateUserRequest,
} from "../schemas/user.schemas";
import type {
  CreateUserRequestDto,
  UpdateUserRequestDto,
  UserByIdResponseDto,
} from "../types/user.types";

interface CreateUserFormProps {
  mode: "create";
  initialData?: never;
  onCancel?: () => void;
}

interface EditUserFormProps {
  mode: "edit";
  initialData: UserByIdResponseDto;
  onCancel?: () => void;
}

type UserFormProps = CreateUserFormProps | EditUserFormProps;

export default function UserForm({
  mode,
  initialData,
  onCancel,
}: UserFormProps) {
  const t = useTranslations();
  const router = useRouter();

  const schema =
    mode === "create" ? createUserRequestSchema : updateUserRequestSchema;

  const form = useForm<CreateUserRequest | UpdateUserRequest>({
    resolver: zodResolver(schema),
    defaultValues:
      mode === "edit" && initialData
        ? {
            id: initialData.id,
            email: initialData.email,
            firstName: initialData.firstName,
            lastName: initialData.lastName,
            phoneNumber: initialData.phoneNumber,
            username: initialData.username,
          }
        : {
            email: "",
            firstName: "",
            id: "",
            lastName: "",
            phoneNumber: "",
            username: "",
          },
  });

  const updateMutation = useUpdateUser(form.setError);
  const createMutation = useCreateUser(form.setError);
  const isSubmitting = updateMutation.isPending || createMutation.isPending;

  const handleSubmit = async (data: CreateUserRequest | UpdateUserRequest) => {
    try {
      if (mode === "create") {
        try {
          await createMutation.mutateAsync(data as CreateUserRequestDto);
          toast.success(t("users.createSuccess"));
          router.push("/dashboard/users");
        } catch (error) {
          console.error("Create user error:", error);
          toast.error(t("users.createError"));
        }
      } else {
        try {
          const updateData = { ...data, id: initialData.id };
          await updateMutation.mutateAsync(updateData as UpdateUserRequestDto);
          toast.success(t("users.updateSuccess"));
        } catch (error) {
          console.error("Update user error:", error);
          toast.error(t("users.updateError"));
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {mode === "create" ? t("users.addUser") : t("users.editUser")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Username */}
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("users.username")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("users.usernamePlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("users.email")}</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder={t("users.emailPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* First Name */}
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("users.firstName")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("users.firstNamePlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Last Name */}
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("users.lastName")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("users.lastNamePlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phone Number */}
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("users.phoneNumber")}</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder={t("users.phoneNumberPlaceholder")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? t("common.saving")
                  : mode === "create"
                    ? t("users.createUser")
                    : t("users.updateUser")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
