"use client";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/core";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import UnitForm from "./components/unit-form";
import UnitList from "./components/unit-list";
import { unitKeys } from "./hooks/useUnits";
import { CanCreate } from "@/components/PermissionWrapper";

export default function UnitsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUnitId, setEditingUnitId] = useState<string | undefined>();
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const t = useTranslations();
  const queryClient = useQueryClient();

  const handleCreateUnit = () => {
    setEditingUnitId(undefined);
    setFormMode("create");
    setIsFormOpen(true);
    void queryClient.invalidateQueries({
      queryKey: unitKeys.all,
    });
  };

  const handleEditUnit = (unitId: string) => {
    setEditingUnitId(unitId);
    setFormMode("edit");
    setIsFormOpen(true);
    void queryClient.invalidateQueries({
      queryKey: unitKeys.all,
    });
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingUnitId(undefined);
    setFormMode("create");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("units.title", { defaultValue: "Units" })}
        description={t("units.description", {
          defaultValue: "Manage measurement units for your products",
        })}
      >
        <CanCreate resource="unit">
          <Button
            onClick={handleCreateUnit}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            {t("units.createNew", { defaultValue: "Create Unit" })}
          </Button>
        </CanCreate>
      </PageHeader>
      <UnitList onEditUnit={handleEditUnit} />

      <UnitForm
        open={isFormOpen}
        onOpenChange={handleCloseForm}
        unitId={editingUnitId}
        mode={formMode}
      />
    </div>
  );
}
