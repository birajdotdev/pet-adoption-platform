import React, { SelectHTMLAttributes } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";

interface CustomSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  placeholder: string;
  name: string;
  errors: FieldErrors;
  options: { value: string; label: string }[];
  className?: string;
  control: Control<any>;
}

const CustomSelect: React.ForwardRefRenderFunction<
  HTMLSelectElement,
  CustomSelectProps
> = ({ label, placeholder, name, errors, options, className, control }) => {
  return (
    <div className="flex flex-col gap-1">
      <Label className="text-violet font-semibold">{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} defaultValue={value}>
            <SelectTrigger
              className={cn(
                className,
                errors[name] &&
                  "border-red-500 focus:ring-red-500 focus:ring-0",
                "text-base"
              )}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      {errors[name] && (
        <span className="text-red-500 text-sm">
          {(errors[name] as any).message}
        </span>
      )}
    </div>
  );
};

export default CustomSelect;
