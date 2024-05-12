import DashboardIcon from "@/assets/Icons/DashboardIcon";
import SideButton from "./SideButton";
import PetIcon from "@/assets/Icons/PetIcon";
import UserIcon from "@/assets/Icons/UserIcon";
import EnquiryIcon from "@/assets/Icons/EnquiryIcon";
import BookIcon from "@/assets/Icons/BookIcon";
import EmailIcon from "@/assets/Icons/EmailIcon";
import logo from "../../assets/img/header_logo.png";


const Sidebar = () => {
  return (
    <div className="bg-white w-1/5 flex flex-col">
      <div className="flex justify-center items-center gap-3">
        <div className="pl-5">
        <img src={logo}alt="logo" className="h-20 w-20"/>
        </div>
        
       
       <h1 className="text-3xl text-violet font-semibold ">Happy Paws</h1> 
      </div>
      <div className="flex-1">
        <SideButton icon={DashboardIcon} text="Dashboard" to="/admin" />
        <SideButton icon={PetIcon} text="Pets" to="/admin/pets" />
        <SideButton icon={UserIcon} text="Users" to="/admin/users" />
        <SideButton
          icon={EnquiryIcon}
          text="Pets Enquiry"
          to="/admin/pets-enquiry"
        />
        <SideButton icon={BookIcon} text="Visit Book" to="/admin/visit-book" />
        <SideButton
          icon={EmailIcon}
          text="Subscribers"
          to="/admin/subscribers"
        />
      </div>
    </div>
  );
};

export default Sidebar;
