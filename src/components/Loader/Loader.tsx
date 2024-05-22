import { cn } from "@/lib/utils";
import { TailSpin } from "react-loader-spinner";

const Loader = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "flex w-full h-screen items-center justify-center",
        className
      )}
    >
      <TailSpin color="#31135E" />
    </div>
  );
};

export default Loader;
