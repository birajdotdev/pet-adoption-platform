import SideButton from "./SideButton";
import logo from "../../assets/img/header_logo.png";
import {
  BookText,
  CircleHelp,
  // CircleUserRound,
  Dog,
  LayoutDashboard,
  Mail,
  MessageSquareText,
  PawPrint,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="bg-violet w-full max-w-72 flex flex-col p-4 gap-8">
      <div className="flex justify-center items-center gap-4">
        <div className="max-h-20 max-w-20 bg-white rounded-full border-2 border-white">
          <img src={logo} alt="logo" className="h-full w-full" />
        </div>
        <h1 className="text-4xl text-white font-bold">Happy Paws</h1>
      </div>
      <div className="flex-1 flex flex-col gap-2 ">
        <SideButton icon={LayoutDashboard} text="Dashboard" to="/admin" />
        <SideButton icon={PawPrint} text="Pets" to="/admin/pets" />
        {/* <SideButton icon={CircleUserRound} text="Users" to="/admin/users" /> */}
        <SideButton
          icon={CircleHelp}
          text="Pets Enquiry"
          to="/admin/pets-enquiry"
        />
        <SideButton icon={BookText} text="Visit Book" to="/admin/visit-book" />
        <SideButton icon={Mail} text="Subscribers" to="/admin/subscribers" />
        <SideButton icon={Dog} text="Donated Pets" to="/admin/donated-pets" />
        <SideButton
          icon={MessageSquareText}
          text="Messages"
          to="/admin/messages"
        />
      </div>
    </div>
  );
};

export default Sidebar;
