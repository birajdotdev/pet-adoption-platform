import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { InputHTMLAttributes } from "react";
import { Controller, FieldErrors, UseFormRegister } from "react-hook-form";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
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
    type,
    accept,
    control,
  }: CustomInputProps,
  props
) => {
  if (type === "file" && accept === "image/*") {
    return (
      <Controller
        control={control}
        name={name}
        rules={{ required: "Recipe picture is required" }}
        render={({ field: { value, onChange, ...field } }) => {
          return (
            <div className="flex flex-col gap-1">
              <Label>{label}</Label>
              <Input
                {...field}
                value={value?.fileName}
                onChange={(event) => {
                  onChange(event.target.files![0]);
                }}
                type="file"
                id="picture"
              />
              {errors[name] && (
                <span className="text-red-500 text-sm">
                  {(errors[name] as any).message}
                </span>
              )}
            </div>
          );
        }}
      />
    );
  }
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
