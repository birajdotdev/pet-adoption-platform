import { Label } from "@radix-ui/react-label";
import { SelectHTMLAttributes } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { Textarea } from "../ui/textarea";
import { cn } from "@/lib/utils";

interface CustomTextAreaProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  placeholder?: string;
  name: string;
  register: UseFormRegister<any>;
  errors: FieldErrors;
  className?: string;
}
const CustomTextArea: React.ForwardRefRenderFunction<
  HTMLSelectElement,
  CustomTextAreaProps
> = ({ label, placeholder, name, register, errors, className }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <Label className="text-violet font-semibold">{label}</Label>}
      <Textarea
        placeholder={placeholder}
        className={cn(
          className,
          errors[name] && "border-red-500 focus:ring-red-500 focus:ring-0",
          "text-base placeholder:text-[#A8AEB8]"
        )}
        {...register(name)}
      />
      {errors[name] && (
        <span className="text-red-500 text-sm">
          {(errors[name] as any).message}
        </span>
      )}
    </div>
  );
};

export default CustomTextArea;
