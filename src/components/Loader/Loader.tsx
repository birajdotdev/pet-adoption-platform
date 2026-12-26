import { cn } from "@/lib/utils";
import { LoaderCircle } from "lucide-react";

const Loader = ({ className }: { className?: string }) => {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "flex w-full h-screen items-center justify-center",
        className,
      )}
    >
      <LoaderCircle className="animate-spin text-violet" />
    </div>
  );
};

export default Loader;
