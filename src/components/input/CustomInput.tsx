import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";

const CustomInput = ({
  className,
  label,
  type = "text",
  id,
  placeholder,
}: {
  className?: string;
  label: string;
  type?: string;
  id?: string;
  placeholder: string;
}) => {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        className={className}
      />
    </div>
  );
};

export default CustomInput;
