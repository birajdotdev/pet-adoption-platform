import { Button } from "../ui/button";
import { Oval } from "react-loader-spinner";

const CustomButton = ({
  isLoading,
  text,
  type,
  className,
}: {
  isLoading?: boolean;
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
}) => {
  return (
    <Button type={type || "button"} className={className}>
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
