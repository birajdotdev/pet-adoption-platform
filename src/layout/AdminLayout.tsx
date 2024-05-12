import Profile from "@/components/Header/Profile";
import Sidebar from "@/components/Sidebar/Sidebar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAppSelector } from "@/features/store";
import {
  BookText,
  CircleHelp,
  LayoutDashboard,
  Mail,
  PawPrint,
  User,
} from "lucide-react";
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
      <TooltipProvider delayDuration={0}>
        <ResizablePanelGroup
          direction="horizontal"
          className="w-full h-screen flex overflow-hidden"
        >
          <Sidebar
            links={[
              { icon: LayoutDashboard, text: "Dashboard", to: "/admin" },
              { icon: PawPrint, text: "Pets", to: "/admin/pets" },
              { icon: User, text: "Users", to: "/admin/users" },
              {
                icon: CircleHelp,
                text: "Pets Enquiry",
                to: "/admin/pets-enquiry",
              },
              { icon: BookText, text: "Visit Book", to: "/admin/visit-book" },
              { icon: Mail, text: "Subscribers", to: "/admin/subscribers" },
            ]}
          />
          <ResizableHandle />
          <ResizablePanel defaultSize={80} className="flex flex-col flex-1">
            <header className="bg-white flex justify-end px-20 py-2">
              <Profile name={user?.name} role={user?.role} />
            </header>
            <main className="bg-[#F6F5F5] px-20 py-16 h-full overflow-hidden">
              <Outlet />
            </main>
          </ResizablePanel>
        </ResizablePanelGroup>
      </TooltipProvider>
    </>
  );
};

export default AdminLayout;
