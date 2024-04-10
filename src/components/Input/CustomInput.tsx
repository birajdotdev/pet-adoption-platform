import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { InputHTMLAttributes } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  id?: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  required?: boolean;
  className?: string;
  errors: FieldErrors;
}

const CustomInput: React.ForwardRefRenderFunction<
  HTMLInputElement,
  CustomInputProps
> = (
  {
    className,
    label,
    type = "text",
    id,
    placeholder,
    register,
    name,
    required = false,
    errors,
  },
  props
) => {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`${className} ${
          errors[name] && "border-red-500 focus:ring-red-500 focus:ring-0"
        }`}
        {...register(name, { required })}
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
