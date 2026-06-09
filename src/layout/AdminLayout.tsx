import Sidebar from "@/components/Sidebar/Sidebar";
import { UserButton } from "@clerk/react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLayout = () => {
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
          <header className="bg-white flex border-b justify-end px-20 py-2">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                },
              }}
            />
          </header>
          <main className="bg-[#F6F5F5] h-full overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;
