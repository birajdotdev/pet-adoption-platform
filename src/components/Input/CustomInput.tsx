import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { InputHTMLAttributes } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import ImageUploadField from "./ImageUploadField";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name: string;
  id?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  className?: string;
  errors: FieldErrors;
  required?: boolean;
  type?: string;
  accept?: string;
  control?: any;
}

const CustomInput: React.ForwardRefRenderFunction<
  HTMLInputElement,
  CustomInputProps
> = ({
  className,
  label,
  id,
  placeholder,
  register,
  name,
  errors,
  required = false,
  type,
  accept,
  control,
  ...props
}: CustomInputProps) => {
  if (type === "file" && accept === "image/*") {
    return (
      <div className="flex flex-col gap-1">
        {label && <Label className="text-violet font-semibold">{label}</Label>}
        <ImageUploadField
          name={name}
          control={control}
          errors={errors}
          placeholder={placeholder}
        />
        {errors[name] && (
          <span className="text-red-500 text-sm">
            {(errors[name] as any).message}
          </span>
        )}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <Label htmlFor={id} className="text-violet font-semibold">
          {label}
        </Label>
      )}
      <Input
        placeholder={placeholder}
        className={`${className} ${
          errors[name] && "border-red-500 focus:ring-red-500 focus:ring-0"
        } text-base`}
        type={type}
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
