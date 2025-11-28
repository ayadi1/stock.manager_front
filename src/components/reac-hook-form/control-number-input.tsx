import {
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { useState } from "react";

type Props<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  allowDecimals?: boolean;
  allowNegative?: boolean;
};

export default function ControlNumberInput<T extends FieldValues = FieldValues>(
  props: Props<T>,
) {
  const [displayValue, setDisplayValue] = useState<string>("");

  const formatNumber = (value: string): string => {
    // Remove any non-numeric characters except decimal point and minus sign
    let cleaned = value.replace(/[^\d.-]/g, "");

    // Handle negative numbers
    if (!props.allowNegative) {
      cleaned = cleaned.replace(/-/g, "");
    } else {
      // Only allow minus at the beginning
      const minusCount = (cleaned.match(/-/g) ?? []).length;
      if (minusCount > 1) {
        cleaned = cleaned.startsWith("-")
          ? "-" + cleaned.replace(/-/g, "")
          : cleaned.replace(/-/g, "");
      }
      if (!cleaned.startsWith("-") && cleaned.includes("-")) {
        cleaned = cleaned.replace(/-/g, "");
      }
    }

    // Handle decimal points
    if (!props.allowDecimals) {
      cleaned = cleaned.replace(/\./g, "");
    } else {
      // Only allow one decimal point
      const parts = cleaned.split(".");
      if (parts.length > 2) {
        cleaned = parts[0] + "." + parts.slice(1).join("");
      }
    }

    return cleaned;
  };

  const handleInputChange = (
    value: string,
    onChange: (value: number | undefined) => void,
  ) => {
    const formattedValue = formatNumber(value);
    setDisplayValue(formattedValue);

    // Convert to number and validate
    if (formattedValue === "" || formattedValue === "-") {
      onChange(undefined);
      return;
    }

    const numericValue = parseFloat(formattedValue);

    // Validate min/max constraints
    if (props.min !== undefined && numericValue < props.min) {
      return; // Don't update if below minimum
    }
    if (props.max !== undefined && numericValue > props.max) {
      return; // Don't update if above maximum
    }

    if (!isNaN(numericValue)) {
      onChange(numericValue);
    }
  };

  const handleBlur = (
    value: string,
    onChange: (value: number | undefined) => void,
  ) => {
    if (value === "" || value === "-") {
      setDisplayValue("");
      onChange(undefined);
      return;
    }

    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      // Apply step rounding if specified
      let finalValue = numericValue;
      if (props.step && props.step !== 1) {
        finalValue = Math.round(numericValue / props.step) * props.step;
      }

      // Apply min/max constraints
      if (props.min !== undefined && finalValue < props.min) {
        finalValue = props.min;
      }
      if (props.max !== undefined && finalValue > props.max) {
        finalValue = props.max;
      }

      setDisplayValue(finalValue.toString());
      onChange(finalValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow: backspace, delete, tab, escape, enter
    if (
      [8, 9, 27, 13, 46].includes(e.keyCode) ||
      // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
      (e.keyCode === 65 && e.ctrlKey === true) ||
      (e.keyCode === 67 && e.ctrlKey === true) ||
      (e.keyCode === 86 && e.ctrlKey === true) ||
      (e.keyCode === 88 && e.ctrlKey === true) ||
      // Allow: home, end, left, right, down, up
      (e.keyCode >= 35 && e.keyCode <= 40)
    ) {
      return;
    }

    // Allow decimal point
    if (props.allowDecimals && e.key === ".") {
      const input = e.target as HTMLInputElement;
      if (!input.value.includes(".")) {
        return;
      }
    }

    // Allow minus sign at the beginning
    if (props.allowNegative && e.key === "-") {
      const input = e.target as HTMLInputElement;
      if (input.selectionStart === 0 && !input.value.includes("-")) {
        return;
      }
    }

    // Ensure that it is a number and stop the keypress
    if (
      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
      (e.keyCode < 96 || e.keyCode > 105)
    ) {
      e.preventDefault();
    }
  };

  return (
    <FormField
      control={props.control}
      name={props.name}
      render={({ field }) => {
        // Sync display value with field value when field value changes externally
        const fieldValueStr = field.value != null ? String(field.value) : "";
        if (field.value !== undefined && displayValue !== fieldValueStr) {
          setDisplayValue(fieldValueStr);
        }

        return (
          <FormItem>
            {props.label && <FormLabel>{props.label}</FormLabel>}
            <FormControl>
              <Input
                placeholder={props.placeholder}
                value={displayValue}
                onChange={(e) =>
                  handleInputChange(e.target.value, field.onChange)
                }
                onBlur={(e) => handleBlur(e.target.value, field.onChange)}
                onKeyDown={handleKeyDown}
                disabled={props.disabled}
                type="text" // Use text to have full control over input
                inputMode="numeric" // Mobile numeric keypad
                min={props.min}
                max={props.max}
                step={props.step}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
