import Profile from "@/components/Header/Profile";
import Sidebar from "@/components/Sidebar/Sidebar";
import { useAppSelector } from "@/features/store";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="bg-[#F6F5F5] w-full h-screen flex">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <header className="bg-white flex justify-end px-20 py-2">
          <Profile name={user?.name} role={user?.role} />
        </header>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
