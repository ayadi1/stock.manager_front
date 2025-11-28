"use client";

import { Button } from "@/components/ui/button";
import confirmAlert from "@/core/utils/confirm-alert";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useConvertEstimateToBill } from "../hooks/useEstimates";

type Props = {
  estimateId: string;
};

export default function EstimateToBillButton(props: Props) {
  const { estimateId } = props;

  const router = useRouter();

  const estimateToBillMutation = useConvertEstimateToBill();
  const t = useTranslations();

  const onConvert = async () => {
    if (!estimateId) return;

    const confirmResult = await confirmAlert({ t });

    if (confirmResult.isConfirmed) {
      estimateToBillMutation.mutate(estimateId, {
        onSuccess: (response) => {
          toast.success("Estimate converted to bill successfully");

          if (response.data?.id) {
            router.push(`/dashboard/bills/${response.data.id}`);
          }
        },
        onError: () => {
          toast.error("Failed to convert estimate to bill");
        },
      });
    }
  };

  const isLoading = estimateToBillMutation.isPending;

  return (
    <Button
      type="button"
      onClick={onConvert}
      disabled={!estimateId || isLoading}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Converting...
        </span>
      ) : (
        "Convert to bill"
      )}
    </Button>
  );
}
