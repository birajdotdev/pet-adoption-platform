import React from "react";
import { Button } from "../ui/button";
import { Oval } from "react-loader-spinner";

const CustomButton = ({
  isLoading,
  text,
  type,
  className,
  icon,
  onClick,
}: {
  isLoading?: boolean;
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}) => {
  if (icon) {
    return (
      <Button
        type={type || "button"}
        className={`${className} w-full flex gap-2`}
        onClick={onClick}
      >
        {icon}
        {text}
      </Button>
    );
  }
  return (
    <Button type={type || "button"} className={className} onClick={onClick}>
      {isLoading ? (
        <Oval
          height={25}
          width={25}
          color="#ffffff"
          secondaryColor="grey"
          strokeWidth={5}
        />
      ) : (
        text
      )}
    </Button>
  );
};

export default CustomButton;
