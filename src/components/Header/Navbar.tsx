import CustomButton from "../Buttons/CustomButton";
import { Link, NavLink } from "react-router-dom";
import ProfileDropDown from "./ProfileDropDown";
import { useAppSelector } from "@/features/store";

const className = ({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) =>
  isActive
    ? "border-b-[3px] border-black font-bold"
    : isPending
    ? "opacity-50"
    : "";

const Navbar = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="bg-white shadow h-20 flex justify-between items-center px-20 sticky top-0 left-0 z-10">
      <div>
        <Link to="/">
          <h1 className="text-3xl font-bold">Logo</h1>
        </Link>
      </div>
      <div className="flex gap-8 text-lg font-semibold">
        <NavLink to="/" className={className}>
          <div>Home</div>
        </NavLink>
        <NavLink to="/find-a-pet" className={className}>
          <div>Find a Pet</div>
        </NavLink>
        <NavLink to="/adoption-process" className={className}>
          <div>Adoption Process</div>
        </NavLink>
        <NavLink to="/about-us" className={className}>
          <div>About Us</div>
        </NavLink>
        <NavLink to="/contact" className={className}>
          <div>Contact</div>
        </NavLink>
      </div>
      {!user ? (
        <div className="flex gap-4">
          <Link to="/login">
            <CustomButton
              text="Login"
              className="rounded-full w-24"
              variant="outline"
            />
          </Link>
          <Link to="/signup">
            <CustomButton text="Signup" className="rounded-full w-24" />
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <ProfileDropDown />
          <div className="flex flex-col">
            <h1 className="text-xl font-medium">{user?.name}</h1>
            <span className="text-slate-600">{user?.role}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
