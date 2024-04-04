import CustomButton from "../Buttons/CustomButton";
import { Link, NavLink } from "react-router-dom";
import ProfileDropDown from "./ProfileDropDown";
import { useAppSelector } from "@/features/store";
import logo from "../../assets/img/logo.png";

const className = ({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) =>
  isActive
    ? "border-b-[3px] border-purple font-bold"
    : isPending
    ? "opacity-50"
    : "hover:text-purple-hover";

const Navbar = ({ isScrolling }: { isScrolling: boolean }) => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div
      className={`bg-white ${
        isScrolling && "shadow"
      } h-20 sticky top-0 left-0 z-20 flex justify-center`}
    >
      <div className="flex justify-between items-center px-10 w-full max-w-screen-xl h-full">
        <div>
          <Link to="/">
            <img src={logo} alt="logo" className="h-12" />
          </Link>
        </div>
        <div className="flex gap-8 text-lg font-semibold text-purple">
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
                text="Log in"
                className="rounded-full text-violet text-md font-semibold"
                variant="ghost"
              />
            </Link>
            <Link to="/signup">
              <CustomButton
                text="Signup"
                className="rounded-full w-28 bg-violet hover:bg-violet-hover text-md font-semibold"
              />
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
    </div>
  );
};

export default Navbar;
