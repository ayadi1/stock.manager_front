"use client";

import { useMemo, useState, useCallback } from "react";
import { Controller } from "react-hook-form";
import type { Control, FieldValues, Path, PathValue } from "react-hook-form";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useSuppliersForDropdownInfinite } from "../hooks/useSuppliers";
import type { SupplierFromDropdownDto } from "../types/supplier.types";

type Props<T extends FieldValues> = {
  control: Control<T, unknown>;
  name: Path<T>;
  label: string;
  defaultValue?: PathValue<T, Path<T>> | undefined;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export default function SupplierDropdown<T extends FieldValues>({
  control,
  name,
  label,
  defaultValue,
  placeholder = "Select a supplier...",
  disabled = false,
  className,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Use infinite query for suppliers
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useSuppliersForDropdownInfinite({ search: search || undefined });

  // Flatten all suppliers from all pages
  const allSuppliers = useMemo(() => {
    if (!data) return [];
    return data.pages.reduce<SupplierFromDropdownDto[]>((acc, page) => {
      if (page.success && page.data) {
        return [...acc, ...page.data.content];
      }
      return acc;
    }, []);
  }, [data]);

  // Load more items when scrolling near the end
  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;

      if (isNearBottom && hasNextPage && !isFetchingNextPage) {
        void fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage],
  );

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className={cn(
                    "w-full justify-between",
                    !field.value && "text-muted-foreground",
                    fieldState.error && "border-destructive",
                  )}
                  disabled={disabled}
                >
                  {field.value
                    ? (allSuppliers.find(
                        (supplier) => supplier.id === field.value,
                      )?.name ?? placeholder)
                    : placeholder}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Search suppliers..."
                  value={search}
                  onValueChange={setSearch}
                />
                <CommandList onScroll={handleScroll}>
                  <CommandEmpty>
                    {isLoading ? (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="ml-2">Loading suppliers...</span>
                      </div>
                    ) : isError ? (
                      "Error loading suppliers."
                    ) : (
                      "No suppliers found."
                    )}
                  </CommandEmpty>
                  <CommandGroup>
                    {allSuppliers.map((supplier) => (
                      <CommandItem
                        key={supplier.id}
                        value={supplier.id}
                        onSelect={() => {
                          field.onChange(supplier.id);
                          setOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            field.value === supplier.id
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        <div className="flex flex-col">
                          <span>{supplier.name}</span>
                        </div>
                      </CommandItem>
                    ))}
                    {isFetchingNextPage && (
                      <div className="flex items-center justify-center py-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-muted-foreground ml-2 text-sm">
                          Loading more...
                        </span>
                      </div>
                    )}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
