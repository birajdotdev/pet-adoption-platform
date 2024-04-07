import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

const SideButton = ({
  icon: Icon,
  text,
  to,
}: {
  icon: React.FC<{ color?: string; height?: string; width?: string }>;
  text: string;
  to: string;
}) => {
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsActive(location.pathname === to);
  }, [location, to]);

  return (
    <NavLink
      to={to}
      end
      className={`flex items-center ${
        isActive
          ? "bg-violet text-white font-medium"
          : "bg-white hover:bg-gray-100"
      } pl-14 py-5 gap-3`}
    >
      <Icon color={isActive ? "white" : ""} height="25" width="25" />
      <p className="text-xl">{text}</p>
    </NavLink>
  );
};

export default SideButton;
