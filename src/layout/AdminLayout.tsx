import Profile from "@/components/Header/Profile";
import Sidebar from "@/components/Sidebar/Sidebar";
import { useAppSelector } from "@/features/store";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLayout = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <>
      <ToastContainer
        closeOnClick={true}
        pauseOnHover={true}
        autoClose={2000}
        className="mt-14"
      />
      <div className="w-full h-screen flex overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <header className="bg-white border-b flex justify-end px-20 py-2">
            <Profile name={user?.name} role={user?.role} />
          </header>
          <main className="bg-[#F6F5F5] px-20 py-16 h-full overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;
