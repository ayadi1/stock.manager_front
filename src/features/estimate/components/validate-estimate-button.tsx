"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useValidateEstimate } from "../hooks/useEstimates";
import confirmAlert from "@/core/utils/confirm-alert";
import { useTranslations } from "next-intl";

type Props = {
  estimateId: string;
};

export default function ValidateEstimateButton(props: Props) {
  const { estimateId } = props;
  const validateMutation = useValidateEstimate();
  const t = useTranslations();

  const onValidate = async () => {
    if (!estimateId) return;

    const confirmResult = await confirmAlert({ t });

    if (confirmResult.isConfirmed) {
      validateMutation.mutate(
        { id: estimateId },
        {
          onSuccess: () => {
            toast.success("Estimate validated successfully");
          },
          onError: () => {
            toast.error("Failed to validate estimate");
          },
        },
      );
    }
  };

  const isLoading = validateMutation.isPending;

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        onClick={onValidate}
        disabled={!estimateId || isLoading}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Validating...
          </span>
        ) : (
          "Validate estimate"
        )}
      </Button>
    </div>
  );
}
