import DashboardIcon from "@/assets/Icons/DashboardIcon";
import SideButton from "./SideButton";
import PetIcon from "@/assets/Icons/PetIcon";
import UserIcon from "@/assets/Icons/UserIcon";
import EnquiryIcon from "@/assets/Icons/EnquiryIcon";
import BookIcon from "@/assets/Icons/BookIcon";
import EmailIcon from "@/assets/Icons/EmailIcon";

const Sidebar = () => {
  return (
    <div className="bg-white w-1/5 flex flex-col">
      <div>
        <h1 className="text-5xl text-center font-semibold py-5">Logo</h1>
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
