import * as React from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const handelTogglePassword = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <div
        className={cn(
          "relative flex h-10 w-full rounded-md border border-input bg-transparent text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <input
          type={showPassword ? "text" : type}
          className={cn(
            "h-full w-full rounded-md border-none bg-background focus:outline-hidden px-3 py-2",
            type === "password" ? "pr-10" : "",
          )}
          ref={ref}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={handelTogglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
          </button>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
export { Input };
