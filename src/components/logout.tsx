"use client";

import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function Logout() {
  const t = useTranslations("auth");

  return (
    <Button onClick={() => signOut()} variant="outline">
      {t("signout")}
    </Button>
  );
}
