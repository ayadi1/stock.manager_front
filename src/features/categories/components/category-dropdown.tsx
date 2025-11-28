"use client";

import { useMemo, useState, useCallback } from "react";
import { Controller, useWatch } from "react-hook-form";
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
import { useCategoriesForDropdownInfinite } from "../hooks/useCategories";
import type { CategoriesFromDropDownDto } from "../types/category.types";

type Props<T extends FieldValues> = {
  control: Control<T, unknown>;
  name: Path<T>;
  label: string;
  defaultValue?: PathValue<T, Path<T>> | undefined;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  showColor?: boolean;
};

export default function CategoryDropdown<T extends FieldValues>({
  control,
  name,
  label,
  defaultValue,
  placeholder = "Select a category...",
  disabled = false,
  className,
  showColor = true,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const value = useWatch({
    control,
    name,
  });

  // Use infinite query for categories
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useCategoriesForDropdownInfinite({ search: search || undefined });

  // Flatten all categories from all pages
  const allCategories = useMemo(() => {
    if (!data) return [];
    return data.pages.reduce<CategoriesFromDropDownDto[]>((acc, page) => {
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

  // Find selected category
  const selectedCategory = useMemo(() => {
    return allCategories.find((category) => category.id === String(value));
  }, [allCategories, value]);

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
                  {field.value ? (
                    <div className="flex items-center gap-2">
                      {showColor && selectedCategory?.hexColor && (
                        <div
                          className="h-4 w-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: selectedCategory.hexColor }}
                        />
                      )}
                      <span>{selectedCategory?.name ?? placeholder}</span>
                    </div>
                  ) : (
                    placeholder
                  )}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Search categories..."
                  value={search}
                  onValueChange={setSearch}
                />
                <CommandList onScroll={handleScroll}>
                  <CommandEmpty>
                    {isLoading ? (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="ml-2">Loading categories...</span>
                      </div>
                    ) : isError ? (
                      "Error loading categories."
                    ) : (
                      "No categories found."
                    )}
                  </CommandEmpty>
                  <CommandGroup>
                    {allCategories.map((category) => (
                      <CommandItem
                        key={category.id}
                        value={category.id}
                        onSelect={() => {
                          field.onChange(category.id);
                          setOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            field.value === category.id
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        <div className="flex items-center gap-2">
                          {showColor && category.hexColor && (
                            <div
                              className="h-4 w-4 rounded-full border border-gray-300"
                              style={{ backgroundColor: category.hexColor }}
                            />
                          )}
                          <span>{category.name}</span>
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
