import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

const SideButton = ({
  icon: Icon,
  text,
  to,
}: {
  icon: LucideIcon;
  text: string;
  to: string;
}) => {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          "flex items-center px-1.5 py-2 gap-3 rounded-md font-medium h-fit w-full",
          isActive
            ? "bg-white text-violet"
            : "hover:bg-purple-hover text-white",
        )
      }
    >
      <Icon size={30} />
      <p className="text-lg text-nowrap">{text}</p>
    </NavLink>
  );
};

export default SideButton;
