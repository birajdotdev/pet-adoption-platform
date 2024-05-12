import SideButton from "./SideButton";
import { ResizablePanel } from "../ui/resizable";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface SidebarProps {
  links: {
    icon: LucideIcon;
    text: string;
    to: string;
  }[];
}

const Sidebar = ({ links }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <ResizablePanel
      defaultSize={20}
      collapsedSize={4}
      collapsible={true}
      minSize={15}
      maxSize={20}
      onCollapse={() => setIsCollapsed(true)}
      onExpand={() => setIsCollapsed(false)}
      className={cn(
        "h-screen",
        isCollapsed && "min-w-[50px] transition-all duration-300 ease-in-out"
      )}
    >
      <div>
        <h1 className="text-5xl text-center font-semibold py-5">Logo</h1>
      </div>
      <div
        data-collapsed={isCollapsed}
        className="group flex flex-col gap-4 py-2 data-[collapsed=true]:py-2"
      >
        <nav className="grid gap-1 px-2 group-[[data-collapsed=true]]:justify-center group-[[data-collapsed=true]]:px-2">
          {links.map((link, index) => (
            <SideButton
              key={index}
              icon={link.icon}
              text={link.text}
              to={link.to}
              isCollapsed={isCollapsed}
            />
          ))}
        </nav>
      </div>
    </ResizablePanel>
  );
};

export default Sidebar;
