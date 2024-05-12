import { NavLink } from "react-router-dom";
import { Tooltip, TooltipTrigger } from "../ui/tooltip";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { LucideIcon } from "lucide-react";

const SideButton = ({
  icon: Icon,
  text,
  to,
  isCollapsed,
}: {
  icon: LucideIcon;
  text: string;
  to: string;
  isCollapsed: boolean;
}) =>
  isCollapsed ? (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>
        <NavLink
          to={to}
          className={({ isActive }) =>
            cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "h-9 w-9",
              isActive &&
                "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
            )
          }
        >
          <Icon className="h-4 w-4" />
          <span className="sr-only">{text}</span>
        </NavLink>
      </TooltipTrigger>
    </Tooltip>
  ) : (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "justify-start",
          isActive &&
            "dark:bg-muted dark:text-white dark:hover:bg-muted dark:hover:text-white"
        )
      }
    >
      <Icon className="mr-2 h-4 w-4" />
      {text}
    </NavLink>
  );

export default SideButton;
