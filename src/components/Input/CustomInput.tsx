import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { InputHTMLAttributes } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  id?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  className?: string;
  errors: FieldErrors;
  required?: boolean;
}

const CustomInput: React.ForwardRefRenderFunction<
  HTMLInputElement,
  CustomInputProps
> = (
  {
    className,
    label,
    id,
    placeholder,
    register,
    name,
    errors,
    required = false,
  }: CustomInputProps,
  props
) => {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        placeholder={placeholder}
        className={`${className} ${
          errors[name] && "border-red-500 focus:ring-red-500 focus:ring-0"
        }`}
        {...register(name, { required: required })}
        {...props}
      />
      {errors[name] && (
        <span className="text-red-500 text-sm">
          {(errors[name] as any).message}
        </span>
      )}
    </div>
  );
};

export default CustomInput;
