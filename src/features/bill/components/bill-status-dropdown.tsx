import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertCircle,
  Ban,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import { toast } from "sonner";
import { useUpdateBillStatus } from "../hooks/useBills";
import type { BillByIdResponseDto } from "../types/bill.types";
import { BillStatus, billStatusColors } from "../types/bill.types";

type Props = {
  bill: BillByIdResponseDto;
};

const statusIcons: Record<
  BillStatus,
  React.ComponentType<{ className?: string }>
> = {
  [BillStatus.DRAFT]: FileText,
  [BillStatus.PENDING]: Clock,
  [BillStatus.APPROVED]: CheckCircle,
  [BillStatus.PAID]: DollarSign,
  [BillStatus.OVERDUE]: AlertCircle,
  [BillStatus.CANCELLED]: XCircle,
  [BillStatus.REJECTED]: Ban,
};

export default function BillStatusDropdown(props: Props) {
  const { bill } = props;

  const t = useTranslations();
  const updateStatusMutation = useUpdateBillStatus();

  const handleStatusChange = (value: string) => {
    const status = value as BillStatus;
    updateStatusMutation.mutate(
      { id: bill.id, status },
      {
        onSuccess: () => {
          toast.success(t("bills.updateSuccess"));
        },
        onError: () => {
          toast.error(t("bills.updateError"));
        },
      },
    );
  };

  const StatusOption = ({ status }: { status: BillStatus }) => {
    const Icon = statusIcons[status];
    return (
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        <span className="capitalize">{status.toLowerCase()}</span>
      </div>
    );
  };

  return (
    <Select
      value={bill.status}
      onValueChange={handleStatusChange}
      disabled={updateStatusMutation.isPending}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue>
          <div className="flex items-center gap-2">
            {React.createElement(statusIcons[bill.status], {
              className: "h-4 w-4",
            })}
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${billStatusColors[bill.status]}`}
            >
              {bill.status}
            </span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {Object.values(BillStatus).map((status) => (
          <SelectItem key={status} value={status}>
            <StatusOption status={status} />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
