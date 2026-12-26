import React from "react";
import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  | null
  | undefined;

const CustomButton = ({
  isLoading,
  text,
  type,
  className,
  icon,
  onClick,
  variant,
}: {
  isLoading?: boolean;
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
}) => {
  if (icon) {
    return (
      <Button
        type={type || "button"}
        className={`${className} w-full flex gap-2`}
        onClick={onClick}
        variant={variant}
      >
        {icon}
        {text}
      </Button>
    );
  }
  return (
    <Button
      type={type || "button"}
      className={className}
      onClick={onClick}
      variant={variant}
    >
      {isLoading ? (
        <LoaderCircle
          className="h-[25px] w-[25px] animate-spin"
          role="status"
          aria-label="Loading"
        />
      ) : (
        text
      )}
    </Button>
  );
};

export default CustomButton;
